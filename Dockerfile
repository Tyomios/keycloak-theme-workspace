FROM quay.io/keycloak/keycloak:latest

RUN mkdir -p /opt/keycloak/providers/
COPY mssql-jdbc.jar /opt/keycloak/providers/mssql-jdbc.jar

COPY themes /opt/keycloak/themes/

ENTRYPOINT ["/opt/keycloak/bin/kc.sh", "start-dev"]
