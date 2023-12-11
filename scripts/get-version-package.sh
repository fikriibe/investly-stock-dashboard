#!/bin/bash

# Get the version from package.json
version=$(node -p "require('./package.json').version")

# Get environment
if [[ -f .env ]]; then
  source .env
  export SENTRY_ORG
  export SENTRY_PROJECT
  export SENTRY_AUTH_TOKEN
else
  echo "Error: .env file not found."
  exit 1
fi


# Set the version to the VERSION variable
export APP_VERSION="$version"

# Print the version for verification
echo "export VERSION=$APP_VERSION"
echo "export SENTRY_PROJECT=$SENTRY_PROJECT"