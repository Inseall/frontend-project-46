.PHONY: install test lint test-coverage

install:
	npm install

test:
	npm test

lint:
	npm run lint

test-coverage:
	npm run test:coverage
