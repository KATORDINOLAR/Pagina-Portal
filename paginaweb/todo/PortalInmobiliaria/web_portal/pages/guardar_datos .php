<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

date_default_timezone_set('America/Lima');

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "chat_bot";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "❌ Error de conexión a la base de datos"]);
    exit();
}

// Zona horaria MySQL
$conn->query("SET time_zone = '-05:00'");

$nombre    = $_POST['nombre'] ?? '';
$telefono  = $_POST['telefono'] ?? '';
$opcion    = $_POST['opcion'] ?? '';
$ubicacion = $_POST['ubicacion'] ?? '';
$origen    = "Chatbot Web";
$fecha     = date("Y-m-d H:i:s");

$sql = "INSERT INTO chatbot (nombre, telefono, opcion_seleccionada, ubicacion, origen, fecha)
        VALUES (?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssssss", $nombre, $telefono, $opcion, $ubicacion, $origen, $fecha);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "📲 Datos guardados correctamente"]);
} else {
    echo json_encode(["success" => false, "message" => "❌ No se pudo guardar en la base de datos"]);
}

$stmt->close();
$conn->close();