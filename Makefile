deploy:
	hugo --gc
	firebase deploy

new:
	hugo new content blog/$$(date +%Y-%m-%d)/index.md
