<!DOCTYPE html>
<html>
<head>
  <title>Self Serve Application login page</title>
  <link rel="stylesheet" href="${url.resourcesPath}/css/main.css" />
  <link
      href="https://fonts.googleapis.com/css2?family=Rubik:wght@300;400;500;700&display=swap"
      rel="stylesheet"
    />
</head>
<body>
  <div id="root"></div>
  <script>
    const params = new URLSearchParams(window.location.search);
  window.__KEYCLOAK_LOGIN_TYPE__ = "password";
  window.__KEYCLOAK_CLIENT_ID__ = "${client.clientId}";
  window.__KEYCLOAK_LOGIN_ACTION__ = "${url.loginAction}";
  window.__KEYCLOAK_PAGE__ = "login";
window.__KEYCLOAK_ERROR__ = {
  <#if message?? && message.type??>
    "type": "${message.type?js_string}"<#if message.summary??>,</#if>
  </#if>
  <#if message?? && message.summary??>
    "summary": "${message.summary?js_string}"
  </#if>
};
  </script>
<#if social.providers?? && (social.providers?size > 0)>
<script>
  window.__KEYCLOAK_IDENTITY_PROVIDERS__ = [
    <#list social.providers as p>
      {
        alias: "${p.alias}",
        displayName: "${p.displayName}",
        loginUrl: "${p.loginUrl}"
      }<#if p_has_next>,</#if>
    </#list>
  ];
</script>
</#if>
  <script src="${url.resourcesPath}/js/main.js"></script>
</body>
</html>
