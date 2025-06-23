
#Choose compose-engine automatically
ifneq ($(shell which docker-compose 2>/dev/null),)
    COMPOSE := docker-compose
else ifneq ($(shell which docker 2>/dev/null),)
    COMPOSE := docker compose
else ifneq ($(shell which podman-compose 2>/dev/null),)
    COMPOSE := podman-compose
else
    $(error No compatible compose tool found)
endif

COMPOSE_FILE=docker-compose.dev.yml
SERVICE_NAME=sveltekit

#For first-time use or after update on Dockerfile, Dependencies, etc
startAndBuild:
	$(COMPOSE) -f $(COMPOSE_FILE) up -d --build

#For everyday workflow, if only code in .svelte, .css, etc was changed	
upDev:
	$(COMPOSE) -f $(COMPOSE_FILE) up -d

downDev:
	$(COMPOSE) -f $(COMPOSE_FILE) down

start:
	$(COMPOSE) start

stop:
	$(COMPOSE) stop

ps:
	$(COMPOSE) -f $(COMPOSE_FILE) ps




