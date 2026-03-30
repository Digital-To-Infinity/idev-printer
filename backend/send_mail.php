<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Adjust these paths if your PHPMailer location differs
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

// Allow cross-origin requests (adjust if needed for security in production)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Only POST allowed"]);
    exit;
}

// Get the JSON input
$data = json_decode(file_get_contents("php://input"));

if (!$data) {
    echo json_encode(["status" => "error", "message" => "No data received"]);
    exit;
}

// Create a new PHPMailer instance
$mail = new PHPMailer(true);

try {
    //Server settings
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';                     // Set the SMTP server to send through
    $mail->SMTPAuth = true;                                   // Enable SMTP authentication
    $mail->Username = 'idevprint@gmail.com';                  // SMTP username (your email)
    $mail->Password = 'mhis sqgt tnyh zbyh';              // SMTP password (use App Password if 2FA is on)
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;         // Enable TLS encryption
    $mail->Port = 587;                                    // TCP port to connect to

    //Recipients
    $mail->setFrom('idevprint@gmail.com', 'Website Contact Form');
    $mail->addAddress('idevprint@gmail.com');                   // Add your receiving email address

    //Content
    $mail->isHTML(true);
    // Determine subject and header based on source
    $formSource = $data->source ?? 'Contact';
    $subjectTitle = ($formSource === 'Modal') ? 'New Popup Enquiry' : 'New Contact Enquiry';

    $mail->Subject = $subjectTitle . ' from ' . ($data->fullName ?? 'Unknown');

    // Construct email body
    $body = "<h3>" . htmlspecialchars($subjectTitle) . "</h3>";
    $body .= "<p><strong>Name:</strong> " . htmlspecialchars($data->fullName ?? '') . "</p>";
    $body .= "<p><strong>Company:</strong> " . htmlspecialchars($data->companyName ?? '') . "</p>";
    $body .= "<p><strong>Phone:</strong> " . htmlspecialchars($data->phone ?? '') . "</p>";
    $body .= "<p><strong>Email:</strong> " . htmlspecialchars($data->email ?? '') . "</p>";
    $body .= "<p><strong>Message:</strong><br>" . nl2br(htmlspecialchars($data->message ?? '')) . "</p>";

    // Add extra fields if they exist (e.g. from EnquiryModal)
    if (isset($data->printerModel)) {
        $body .= "<p><strong>Interested Model:</strong> " . htmlspecialchars($data->printerModel) . "</p>";
    }
    if (isset($data->requirements)) {
        $body .= "<p><strong>Requirements:</strong><br>" . nl2br(htmlspecialchars($data->requirements)) . "</p>";
    }

    $mail->Body = $body;

    $mail->send();
    echo json_encode(["status" => "success", "message" => "Message has been sent"]);
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => "Message could not be sent. Mailer Error: {$mail->ErrorInfo}"]);
}
?>