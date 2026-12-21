# Architecture
- Keep the legacy LMSProvider and all lan-house operations unchanged; AcademicProvider shadows its context for school screens using Cloud Auth and school tables, so academic repairs cannot mutate lan-house records.
- Store academic roles in user_roles, verify privileged school operations server-side, and never authenticate school users from local storage.
