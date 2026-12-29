<?php
/*
Plugin Name: S24 Site Code
Description: Shared styles and scripts for sansel06.com: themes, banner patterns, settings menu, dark mode, logo and hidden extras. The site header needs this plugin, so keep it active.
Version: 1.0
Author: Sanjay Selvam
*/
if ( ! defined( 'ABSPATH' ) ) { exit; }

function s24_code_url( $file ) {
	return plugins_url( $file, __FILE__ ) . '?v=' . filemtime( __DIR__ . '/' . $file );
}

function s24_code_files() {
	$inner = ! is_front_page() && ! is_404();
	return array(
		'css' => $inner ? array( 'core.css', 'inner.css' ) : array( 'core.css' ),
		'js'  => $inner ? array( 'core.js', 'inner.js' ) : array( 'core.js' ),
	);
}

add_action( 'wp_head', function () {
	$f = s24_code_files();
	foreach ( $f['css'] as $x ) { echo '<link rel="preload" as="style" href="' . esc_url( s24_code_url( $x ) ) . '">' . "\n"; }
	foreach ( $f['js'] as $x ) { echo '<link rel="preload" as="script" href="' . esc_url( s24_code_url( $x ) ) . '">' . "\n"; }
	echo "<style>@media screen{html.skm-dark{background:#14161a;color-scheme:dark}}</style>\n";
	echo "<script>(function(){var v=null;try{v=localStorage.getItem('skm-theme')}catch(e){}if(v===null){if(matchMedia('(prefers-color-scheme:dark)').matches)v='dark'}if(v==='dark')document.documentElement.classList.add('skm-dark')})()</script>\n";
}, 1 );

add_filter( 'render_block_core/html', function ( $html ) {
	if ( strpos( $html, '<!--s24-code-->' ) === false ) { return $html; }
	$f = s24_code_files();
	$t = '';
	foreach ( $f['css'] as $x ) { $t .= '<link rel="stylesheet" href="' . esc_url( s24_code_url( $x ) ) . '">' . "\n"; }
	foreach ( $f['js'] as $x ) { $t .= '<script src="' . esc_url( s24_code_url( $x ) ) . '"></' . 'script>' . "\n"; }
	return str_replace( '<!--s24-code-->', $t, $html );
}, 20 );

/* fetch the next page as soon as a link is hovered or touched, so it opens faster */
add_filter( 'wp_speculation_rules_configuration', function () {
	return array( 'mode' => 'prefetch', 'eagerness' => 'moderate' );
}, 20 );

/* the font list has its own address per font set, so browsers can keep it for 30 days instead of 10 minutes */
if ( wp_doing_ajax() && isset( $_GET['action'] ) && 'kubio_get_google_font_css' === $_GET['action'] ) {
	header_register_callback( function () {
		if ( 200 === http_response_code() ) {
			header( 'Cache-Control: public, max-age=2592000' );
			header_remove( 'Expires' );
		}
	} );
}
