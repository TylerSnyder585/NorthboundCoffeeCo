NorthBound Coffee Co. Migration Log
Migration Method
I migrated my NorthBound Coffee Co. website from LocalWP to the class hosting server using the All-in-One WP Migration plugin.

Before migrating, I created a backup using UpdraftPlus and exported my website as a .wpress file.

Live Website
http://btcsoftware.pro/tsnyder7/WordPress2026/wordpress/

Problems and Solutions
1. Upload Size Limit
The hosting server originally had a 2 MB upload limit, but my website backup was 289 MB.

I created a .user.ini file with updated PHP upload settings and uploaded it using FileZilla.

This increased the upload limit to 512 MB, allowing me to import my website.

2. PHP Version Difference
My LocalWP installation used PHP 8.2, while the hosting server used PHP 8.1.

The migration plugin displayed a compatibility warning, but the import completed successfully.

3. Burst Statistics Errors
After migration, Burst Statistics was still attempting to connect to my old .local URL.

I deactivated Burst Statistics because it was not required for my project. This resolved the console errors.

4. Broken Pattern Link
One of my patterns contained an incorrect link to the Menu page.

I corrected the link and confirmed that navigation worked properly.

5. REST API Application
My JavaScript menu application did not transfer automatically with the WordPress migration.

I uploaded the application separately using FileZilla.

The application initially returned a 404 error because the JavaScript API path was incorrect.

I updated the API path to match the live WordPress installation.

Afterward, the menu items, category filters, and search functionality worked correctly.

URL Verification
Both WordPress Address and Site Address use the correct HTTP server URL.

I checked the homepage source for .local references and found none.

I also saved the permalink settings.

Security
I changed my WordPress administrator password after migration.

HTTPS Plan
The class hosting server uses HTTP.

For a real production launch, I would install an SSL/TLS certificate, configure WordPress to use HTTPS, update internal URLs, redirect HTTP traffic to HTTPS, and test the website for mixed-content errors.

Dry-Run Documentation
I used a migration plugin rather than WP-CLI, so I did not perform a WP-CLI search-replace dry run.

I verified the migrated URLs manually instead.