#!/bin/bash

# Get the version from package.json
version=$(node -p "require('./package.json').version")

# Set the version to the VERSION variable
export APP_VERSION="$version"

# Print the version for verification
echo "export VERSION=$APP_VERSION"