<?php
// Local integration-test harness: exercise the real endpoint, capturing mail
// instead of contacting an SMTP service. Never deploy this fixture.
namespace ContactEndpointTest;

function mail($to, $subject, $body, $headers)
{
    if (($_SERVER['HTTP_X_TEST_MAIL_FAILURE'] ?? '') === '1') {
        return false;
    }
    file_put_contents(getenv('CONTACT_TEST_MAIL_CAPTURE'), json_encode(array(
        'to' => $to,
        'subject' => $subject,
        'body' => base64_decode($body),
        'headers' => $headers,
    )));
    return true;
}

function sys_get_temp_dir()
{
    return getenv('CONTACT_TEST_TEMP_DIR');
}

$_SERVER['REMOTE_ADDR'] = $_SERVER['HTTP_X_TEST_CLIENT_IP'] ?? '127.0.0.1';
$endpoint = dirname(__DIR__, 2) . '/public/api/contact.php';
$source = \file_get_contents($endpoint);
// Evaluate in this namespace so only mail and temporary storage are replaced.
// Preserve the endpoint's directory for its shared options file.
$source = str_replace('__DIR__', var_export(dirname($endpoint), true), substr($source, 5));
eval('namespace ContactEndpointTest;' . $source);
