<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'error'   => 'Method not allowed.',
    ]);
    exit;
}

require_once __DIR__ . '/config/data.php';

// Silent honeypot check for automated bots
$honeypot = trim((string) ($_POST['website_url'] ?? ''));
if ($honeypot !== '') {
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your inquiry has been received.',
    ]);
    exit;
}

// Collect and sanitize fields
$name    = trim(strip_tags((string) ($_POST['name'] ?? '')));
$email   = trim((string) ($_POST['email'] ?? ''));
$phone   = trim(strip_tags((string) ($_POST['phone'] ?? '')));
$service = trim(strip_tags((string) ($_POST['service'] ?? '')));
$budget  = trim(strip_tags((string) ($_POST['budget'] ?? '')));
$message = trim(strip_tags((string) ($_POST['message'] ?? '')));

// Validation
if ($name === '' || mb_strlen($name) < 2) {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Please enter your full name.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Please enter a valid email address.']);
    exit;
}

if ($service === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Please select a service discipline.']);
    exit;
}

if ($budget === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Please enter or choose your estimated budget.']);
    exit;
}

if ($message === '' || mb_strlen($message) < 8) {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Please add a short note about your project goals.']);
    exit;
}

$service_label = isset($services[$service])
    ? $services[$service]['name']
    : ($service === 'bundle' ? 'Multi-Service Custom Bundle' : $service);

// 1. Log Lead Safely to CSV (storage/leads.csv)
$storage_dir = __DIR__ . '/storage';
if (!is_dir($storage_dir)) {
    @mkdir($storage_dir, 0755, true);
}

// Protect storage folder on Apache
$htaccess_path = $storage_dir . '/.htaccess';
if (is_dir($storage_dir) && !file_exists($htaccess_path)) {
    @file_put_contents($htaccess_path, "Require all denied\n");
}

$csv_path  = $storage_dir . '/leads.csv';
$is_new    = !file_exists($csv_path);
$csv_saved = false;

$fp = @fopen($csv_path, 'ab');
if ($fp !== false) {
    if (flock($fp, LOCK_EX)) {
        if ($is_new) {
            fputcsv($fp, ['Timestamp', 'Name', 'Email', 'Phone', 'Service', 'Budget', 'Message', 'IP']);
        }
        fputcsv($fp, [
            date('Y-m-d H:i:s'),
            $name,
            $email,
            $phone,
            $service_label,
            $budget,
            preg_replace('/\s+/', ' ', $message),
            $_SERVER['REMOTE_ADDR'] ?? '',
        ]);
        flock($fp, LOCK_UN);
        $csv_saved = true;
    }
    fclose($fp);
}

// 2. Attempt Email Notification via PHP mail() (non-blocking if local SMTP isn't configured)
$to      = $site_config['contact']['email'];
$subject = "New Inquiry [{$service_label}] — {$name} | " . $site_config['brand']['full_name'];
$body    = "New project inquiry submitted on " . $site_config['brand']['full_name'] . "\n\n"
         . "Name: {$name}\n"
         . "Email: {$email}\n"
         . "Phone: " . ($phone !== '' ? $phone : 'N/A') . "\n"
         . "Service: {$service_label}\n"
         . "Estimated Budget: {$budget}\n\n"
         . "Message:\n{$message}\n";

$headers = "From: noreply@itsdataml.com\r\n"
         . "Reply-To: {$email}\r\n"
         . "X-Mailer: PHP/" . phpversion();

$mail_sent = @mail($to, $subject, $body, $headers);

if (!$csv_saved && !$mail_sent) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error'   => 'Could not record your inquiry on the server. Please email us directly at ' . $to . '.',
    ]);
    exit;
}

echo json_encode([
    'success' => true,
    'message' => "Thanks {$name}! Your {$service_label} inquiry (Budget: {$budget}) has been logged and sent to {$site_config['founder']['name']}. We will reply within 1 business day.",
]);
