FROM hashicorp/terraform:light

# Install dependencies
RUN apk add --no-cache \
    git \
    python3 \
    py3-pip \
    aws-cli \
    curl \
    bash \
    && pip3 install --no-cache-dir c7n c7n-left

# Set working directory
WORKDIR /workspace

# Default command to keep container running (if needed) or entrypoint
CMD ["/bin/bash"]
