<?php
/**
 * Our header template.
 *
 * @package Tasty/Framework
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Tasty\Framework\Utils\Url;
?>
<div class="tasty_framework_loader"></div>

<?php \Tasty\Framework\Admin\Inbox\Template::render_banner(); ?>

<div class="tasty-framework-header tasty-flex">
	<div class="tasty-framework-header-container tasty-flex">
		<div class="tasty-framework-header-logo tasty-flex tasty-no-gap">
			<img src="<?php echo esc_url( $data['logo'] ); ?>" alt="">
			<h1 class="tasty-framework-header-title">
				<span class="screen-reader-text">WP Tasty</span>
				<span class="tasty-framework-header-title-separator" aria-hidden="true">/</span> <?php echo esc_html( $data['title'] ); ?>
			</h1>
		</div>
		<p class="tasty-framework-header-support">
			<a target="_blank" rel="noopener" href="<?php echo esc_url( Url::add_utm_params( 'support', array( 'utm_content' => 'header' ) ) ); ?>">
				<?php esc_html_e( 'Support & Documentation', 'tasty-recipes-lite' ); ?>
				<span class="screen-reader-text"><?php esc_html_e( '(opens in a new tab)', 'tasty-recipes-lite' ); ?></span>
				<span class="tasty-framework-header-support-icon dashicons dashicons-external" aria-hidden="true"></span>
			</a>
		</p>
	</div>
</div>
