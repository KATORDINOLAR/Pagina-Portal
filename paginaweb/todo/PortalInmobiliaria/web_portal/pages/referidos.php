<?php
// Conexión directa a la base de datos
$servername = "localhost";
$username = "root";
$password = "";
$database = "clientes_referidos";

$conn = new mysqli($servername, $username, $password, $database);

if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $tipoDocumento = $_POST['tipoDocumento'] ?? '';
    $numeroDocumento = $_POST['numeroDocumento'] ?? '';
    $nombreCliente = $_POST['nombreCliente'] ?? '';
    $dniReferido = $_POST['dniReferido'] ?? '';
    $nombresReferido = $_POST['nombresReferido'] ?? '';
    $telefonoReferido = $_POST['telefonoReferido'] ?? '';
    $emailReferido = $_POST['emailReferido'] ?? '';
    $interesProyecto = $_POST['interesProyecto'] ?? '';

    if (
        !empty($tipoDocumento) && !empty($numeroDocumento) && !empty($nombreCliente) &&
        !empty($dniReferido) && !empty($nombresReferido) && !empty($telefonoReferido) && !empty($emailReferido)
    ) {
        $sql = "INSERT INTO referidos (
                    tipo_documento, numero_documento, nombre_cliente,
                    dni_referido, nombres_referido, telefono_referido,
                    email_referido, interes_proyecto
                ) VALUES (
                    '$tipoDocumento', '$numeroDocumento', '$nombreCliente',
                    '$dniReferido', '$nombresReferido', '$telefonoReferido',
                    '$emailReferido', '$interesProyecto'
                )";

        if (mysqli_query($conn, $sql)) {
            echo "✅ Registro guardado correctamente.";
        } else {
            echo "❌ Error al guardar: " . mysqli_error($conn);
        }
    } else {
        echo "⚠️ Por favor, completa todos los campos obligatorios.";
    }
}
$conn->close();
?>
