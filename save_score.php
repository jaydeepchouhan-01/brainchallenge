<?php
// Receives a game result and appends it to scores.json.
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'POST requests only']);
    exit;
}
$input = json_decode(file_get_contents('php://input'), true);
$name = trim($input['name'] ?? 'Player');
$score = filter_var($input['score'] ?? null, FILTER_VALIDATE_INT);
$correct = filter_var($input['correct'] ?? null, FILTER_VALIDATE_INT);
$total = filter_var($input['total'] ?? null, FILTER_VALIDATE_INT);
if ($score === false || $correct === false || $total === false || $score < 0 || $score > 100 || $correct < 0 || $total !== 10) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid score data']);
    exit;
}
$name = mb_substr(strip_tags($name), 0, 20);
$entry = ['name' => $name ?: 'Player', 'score' => $score, 'correct' => $correct, 'total' => $total, 'played_at' => date('c')];
$file = __DIR__ . '/scores.json';
$records = [];
if (file_exists($file)) {
    $records = json_decode(file_get_contents($file), true) ?: [];
}
$records[] = $entry;
if (count($records) > 500) $records = array_slice($records, -500);
$result = file_put_contents($file, json_encode($records, JSON_PRETTY_PRINT), LOCK_EX);
if ($result === false) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not write score file']);
    exit;
}
echo json_encode(['success' => true]);
?>