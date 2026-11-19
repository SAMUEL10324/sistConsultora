<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Recuperación de Contraseña - Consultora SEJ</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: 'Segoe UI', Arial, Helvetica, sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; color: #1e293b;">

    <!-- Contenedor Principal / Background -->
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f1f5f9; padding: 40px 15px;">
        <tr>
            <td align="center">
                <!-- Tarjeta del Correo -->
                <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0;">
                    
                    <!-- Encabezado Corporativo -->
                    <tr>
                        <td style="background-color: #1e3a8a; padding: 32px 36px; text-align: center; border-bottom: 4px solid #3b82f6;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase;">
                                Consultora SEJ
                            </h1>
                            <p style="margin: 6px 0 0 0; color: #bfdbfe; font-size: 13px; font-weight: 400; letter-spacing: 0.3px;">
                                Sistema de Gestión Interna y Consultoría
                            </p>
                        </td>
                    </tr>

                    <!-- Contenido Central -->
                    <tr>
                        <td style="padding: 36px 36px 28px 36px;">
                            <!-- Saludo -->
                            <p style="margin: 0 0 16px 0; font-size: 16px; line-height: 1.6; color: #1e293b; font-weight: 600;">
                                Estimado/a {{ $usuario->name ?? 'Usuario' }} {{ $usuario->apellido ?? '' }},
                            </p>

                            <!-- Notificación formal de solicitud -->
                            <p style="margin: 0 0 20px 0; font-size: 15px; line-height: 1.6; color: #475569;">
                                Hemos recibido una solicitud para restablecer la contraseña de acceso a su cuenta en la plataforma de <strong>Consultora SEJ</strong>.
                            </p>

                            <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 1.6; color: #475569;">
                                Para definir una nueva contraseña y recuperar su acceso de inmediato, por favor haga clic en el siguiente botón:
                            </p>

                            <!-- Botón Principal: Restablecer Contraseña -->
                            <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin: 24px 0 28px 0;">
                                <tr>
                                    <td align="center">
                                        <a href="{{ $url }}" target="_blank" style="background-color: #1e3a8a; color: #ffffff; text-decoration: none; font-size: 15px; font-weight: 600; padding: 14px 32px; border-radius: 6px; display: inline-block; letter-spacing: 0.3px; box-shadow: 0 2px 4px rgba(30, 58, 138, 0.2);">
                                            Restablecer mi Contraseña
                                        </a>
                                    </td>
                                </tr>
                            </table>

                            <!-- Recuadro Informativo de Caducidad -->
                            <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin: 20px 0; background-color: #f8fafc; border: 1px solid #cbd5e1; border-left: 4px solid #2563eb; border-radius: 6px;">
                                <tr>
                                    <td style="padding: 16px 20px;">
                                        <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #334155;">
                                            ⏱️ <strong>Tiempo de validez:</strong> Este enlace de recuperación es de un solo uso y expirará automáticamente en <strong>{{ $tiempoExpiracion }} minutos</strong>.
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            <!-- Aviso Obligatorio de Seguridad -->
                            <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin: 20px 0 24px 0; background-color: #fffbeb; border: 1px solid #fde68a; border-left: 4px solid #f59e0b; border-radius: 6px;">
                                <tr>
                                    <td style="padding: 14px 18px;">
                                        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                                            <tr>
                                                <td style="vertical-align: top; width: 24px; padding-right: 10px;">
                                                    <span style="font-size: 18px; line-height: 1;">🛡️</span>
                                                </td>
                                                <td style="vertical-align: middle;">
                                                    <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #92400e; font-weight: 500;">
                                                        Si usted no solicitó este cambio de contraseña, desestime este mensaje. Su cuenta y contraseña actual continuarán completamente seguras.
                                                    </p>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <!-- Enlace alternativo si el botón no responde -->
                            <p style="margin: 24px 0 0 0; font-size: 12px; line-height: 1.5; color: #94a3b8; text-align: center;">
                                Si tiene dificultades con el botón, copie y pegue la siguiente dirección en su navegador:<br>
                                <a href="{{ $url }}" style="color: #2563eb; text-decoration: underline; word-break: break-all;">{{ $url }}</a>
                            </p>
                        </td>
                    </tr>

                    <!-- Pie de Página Corporativo -->
                    <tr>
                        <td style="padding: 24px 36px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; text-align: center;">
                            <p style="margin: 0 0 6px 0; font-size: 12px; font-weight: 600; color: #64748b;">
                                Consultora SEJ &copy; {{ date('Y') }} - Todos los derechos reservados.
                            </p>
                            <p style="margin: 0; font-size: 11px; line-height: 1.4; color: #94a3b8;">
                                Este mensaje ha sido emitido de manera automática por razones de seguridad. Por favor no responda a este remitente.
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>

</body>
</html>
