install:
	npm ci

calc-trainer:
	node bin/calc-trainer.js

publish:
	npm publish --dry-run
