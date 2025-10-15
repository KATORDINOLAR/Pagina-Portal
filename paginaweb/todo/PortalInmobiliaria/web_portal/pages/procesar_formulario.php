<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "clientes";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("❌ Error de conexión: " . $conn->connect_error);
}

$nombres_apellidos = $_POST['nombres_apellidos'];
$dni = $_POST['dni'];
$telefono = $_POST['telefono'];
$correo = $_POST['correo'];
$propiedad = $_POST['propiedad'];
$mensaje = $_POST['mensaje'];

$sql = "INSERT INTO clientes (nombres_apellidos, dni, telefono, correo, propiedad, mensaje) 
        VALUES (?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssssss", $nombres_apellidos, $dni, $telefono, $correo, $propiedad, $mensaje);

if ($stmt->execute()) {
    echo "✅ Registro exitoso. Gracias, $nombres_apellidos.";
} else {
    echo "❌ Error: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>
