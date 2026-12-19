<?php
/**
 * Title: page-contact
 * Slug: /page-contact
 * Inserter: no
 */
?>
<!-- wp:template-part {"slug":"header","area":"header"} /-->

<!-- wp:group {"style":{"spacing":{"padding":{"top":"var:preset|spacing|50","bottom":"var:preset|spacing|50"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group" style="padding-top:var(--wp--preset--spacing--50);padding-bottom:var(--wp--preset--spacing--50)"><!-- wp:heading {"level":1,"className":"is-style-text-display","style":{"typography":{"textAlign":"center","fontStyle":"normal","fontWeight":"400"}},"fontFamily":"display"} -->
<h1 class="wp-block-heading has-text-align-center is-style-text-display has-display-font-family" style="font-style:normal;font-weight:400">Stop by Northbound</h1>
<!-- /wp:heading -->

<!-- wp:columns -->
<div class="wp-block-columns"><!-- wp:column {"width":"66.66%"} -->
<div class="wp-block-column" style="flex-basis:66.66%"><!-- wp:image {"sizeSlug":"full","linkDestination":"none"} -->
<figure class="wp-block-image size-full"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/images/mapimage.jpg" alt="" /></figure>
<!-- /wp:image --></div>
<!-- /wp:column -->

<!-- wp:column {"width":"33.33%"} -->
<div class="wp-block-column" style="flex-basis:33.33%"><!-- wp:paragraph -->
<p>Stop by Northbound on your next visit to northern Wisconsin. </p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Visit us at 4827 Pine Ridge Trail Eagle River, WI 54521</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Questions? Call 608-555-5555</p>
<!-- /wp:paragraph -->

<!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button {"backgroundColor":"accent-2","className":"is-style-outline","style":{"typography":{"textAlign":"center"},"border":{"style":"solid","color":"currentColor","radius":{"topLeft":"300px","topRight":"300px","bottomLeft":"300px","bottomRight":"300px"},"width":"2px"}}} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link has-accent-2-background-color has-background has-border-color has-text-align-center wp-element-button" style="border-color:currentColor;border-style:solid;border-width:2px;border-top-left-radius:300px;border-top-right-radius:300px;border-bottom-left-radius:300px;border-bottom-right-radius:300px">DIRECTIONS</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->

<!-- wp:template-part {"slug":"footer","area":"footer"} /-->