# Lahijan academy and proposed webshop

Published 2026-12-15:
- https://setai.no/tennis/ — original green scroll-driven table tennis landing page.
- https://setai.no/tennis/v2/ — sports editorial landing page with proposed academy webshop.
- https://setai.no/tennis/v2/#shop — product catalog.

Owner approved /tennis/ and /tennis/v2/, and explicitly approved a proposed assortment with prices on request. Existing agency homepage and /v2/ are outside this scope.

V2 includes six illustrated proposed products: beginner racket, training balls, racket case, training shirt, indoor shoes, and a starter bundle. These are suggestions, not confirmed brands, stock or offers. No invented prices. Category filters, a local-storage inquiry basket, quantity controls, removal, request text generation/copy, shop sharing and the supplied academy telephone are included. No payment, stock reservation, order submission, referral tracking, commissions or automatic messages are implemented.

Both pages retain the exact supplied Balad and Google Maps directions. Address and telephone are from the supplied listing. MotionSites catalog was consulted earlier, but prompt/project creation required an active Studio plan. Pages contain original code and artwork, not licensed MotionSites source.

Verified: JavaScript syntax; browser flow for adding products, changing quantities, preparing quote text, persistence after reload and category filtering. Public HTTPS returned 200 for both pages; correct production webshop and directions links were verified. Mobile layouts are implemented but have not had device-specific browser QA.

Deployment: production server vps-5359843, 5.249.252.88, Nginx root /var/www/setai. Published new tennis directory atomically from commit 99d3ff5a1606b3616747da6f77fd3a40a3a34ffe after SHA-256 verification. Homepage checksum remained e601214649e61ea231ea12bc18e32020eb34cbb7e40b16a1f2bdc41ce4937dda. No Nginx configuration changes or service restarts were needed.
