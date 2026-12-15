# Lahijan table tennis landing pages

Approved destination: https://setai.no/tennis/ and https://setai.no/tennis/v2/.

Both pages are self-contained HTML/CSS/JavaScript with no build step or external runtime dependencies. Both include the exact Balad and Google Maps directions supplied by the owner. Telephone and address come from the supplied academy listing.

V1: green table tennis scroll story. V2: original dark sports editorial design with orange accents and closer camera motion. The MotionSites catalog was consulted; its prompt and Studio project creation were unavailable without an active Studio plan. V2 does not contain licensed MotionSites source.

Validation: JavaScript syntax checked; both supplied map URLs verified; desktop browser checked for V2 opening, navigation and visible directions buttons. Pause motion and reduced motion are supported. Mobile-specific browser QA has not been completed.

Production deployment is pending. The connected Desktop Commander device 1431514 is the former origin at 5.249.255.116. Both pages were installed at /var/www/setai/tennis/ there, their SHA-256 hashes were verified, and local HTTPS returns 200. The existing homepage checksum was preserved. Public DNS for setai.no resolves to 5.249.252.88, which still returns HTTP 404 for /tennis/. SSH authentication from the connected device was rejected. Connect the current production server before final publication. No website deployment workflow was found in the repository. Deploy only the tennis directory into the verified production document root; preserve the agency homepage and existing /v2/.

Private review versions are available at https://lahijan-table-tennis-motion.nasrinx.chatgpt.site/ and https://lahijan-table-tennis-motion.nasrinx.chatgpt.site/v2/ (ChatGPT sign-in required).
