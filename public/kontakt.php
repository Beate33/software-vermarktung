<?php
// Nimmt die Eingaben aus dem Kontaktformular entgegen und verschickt eine E-Mail an Hexe
// sowie eine kurze automatische Dankes-Mail an die anfragende Person.

// Fehlerausgabe unterdrücken, damit eine PHP-Warnung nicht die JSON-Antwort zerstört
// (sonst zeigt das Formular fälschlich "Fehler", auch wenn der Versand geklappt hat).
error_reporting(0);
ini_set('display_errors', '0');

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'method_not_allowed']);
    exit;
}

function hexe_clean_header_value(string $value): string {
    // Zeilenumbrüche entfernen, damit niemand zusätzliche Mail-Kopfzeilen einschleusen kann
    $value = str_replace(["\r", "\n"], ' ', $value);
    return trim($value);
}

$name = isset($_POST['name']) ? hexe_clean_header_value((string) $_POST['name']) : '';
$email = isset($_POST['email']) ? hexe_clean_header_value((string) $_POST['email']) : '';
$nachricht = isset($_POST['nachricht']) ? (string) $_POST['nachricht'] : '';
$website = isset($_POST['website']) ? (string) $_POST['website'] : ''; // verstecktes Spam-Schutzfeld
$loadedAt = isset($_POST['loaded_at']) ? (float) $_POST['loaded_at'] : 0;

// Längen begrenzen, damit niemand übergroße Mails erzwingt
$name = mb_substr($name, 0, 100);
$email = mb_substr($email, 0, 150);
$nachricht = mb_substr($nachricht, 0, 3000);

// Spam-Schutz 1: verstecktes Feld wurde ausgefüllt -> so tun, als wäre alles ok, aber nichts senden
if ($website !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

// Spam-Schutz 2: zwischen Laden des Formulars und Absenden müssen mindestens 3 Sekunden liegen
$now = microtime(true);
if ($loadedAt > 0 && ($now - $loadedAt) < 3) {
    echo json_encode(['ok' => true]);
    exit;
}

// Pflichtfelder prüfen
if ($name === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_input']);
    exit;
}

if (!function_exists('mail')) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'mail_not_available']);
    exit;
}

$empfaenger = 'hexe@beatehauk.de';
$absender = 'noreply@beatehauk.de';

// Envelope-Absender mitgeben: viele Hoster benötigen das für zuverlässigen Mail-Versand
$zusatzParameter = '-f' . $absender;

$betreff = '=?UTF-8?B?' . base64_encode('Neue Anfrage über die Hexe-Website') . '?=';
$text = "Neue Kontaktanfrage über die Hexe-Website:\n\n";
$text .= "Name: " . $name . "\n";
$text .= "E-Mail: " . $email . "\n\n";
$text .= "Nachricht:\n" . $nachricht . "\n";

$headers = [];
$headers[] = 'From: Hexe Website <' . $absender . '>';
$headers[] = 'Reply-To: ' . $email;
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'X-Mailer: PHP/' . phpversion();

$versandOk = @mail($empfaenger, $betreff, $text, implode("\r\n", $headers), $zusatzParameter);

// Automatische kurze Dankes-Mail an die anfragende Person
if ($versandOk) {
    $dankeBetreff = '=?UTF-8?B?' . base64_encode('Danke für deine Nachricht') . '?=';
    $dankeText = "Hallo " . $name . ",\n\n";
    $dankeText .= "danke für deine Nachricht an Hexe. Wir melden uns so schnell wie möglich bei dir.\n\n";
    $dankeText .= "Deine Nachricht:\n" . $nachricht . "\n\n";
    $dankeText .= "Liebe Grüße\nHexe\n";

    $dankeHeaders = [];
    $dankeHeaders[] = 'From: Hexe <' . $absender . '>';
    $dankeHeaders[] = 'Content-Type: text/plain; charset=UTF-8';
    $dankeHeaders[] = 'MIME-Version: 1.0';
    $dankeHeaders[] = 'X-Mailer: PHP/' . phpversion();

    @mail($email, $dankeBetreff, $dankeText, implode("\r\n", $dankeHeaders), $zusatzParameter);
}

if ($versandOk) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'mail_failed']);
}
