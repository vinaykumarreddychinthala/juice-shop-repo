FROM alpine AS builder

RUN apk add curl

COPY smoke-test.sh smoke-test.sh

FROM alpine

USER nonrootuser

COPY --from=builder smoke-test.sh smoke-test.sh

CMD ["sh", "smoke-test.sh", "http://app:3000"]
