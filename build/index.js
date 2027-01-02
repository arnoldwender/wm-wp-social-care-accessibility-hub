/**
 * Gutenberg block editor source for wm-social-care-accessibility-hub.
 *
 * Uses WordPress core globals — zero external CDN or npm build dependencies.
 */
( function ( wp ) {
	'use strict';

	var registerBlockType = wp.blocks.registerBlockType;
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var __ = wp.i18n.__;
	var useBlockProps = wp.blockEditor.useBlockProps;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var PanelBody = wp.components.PanelBody;
	var TextControl = wp.components.TextControl;
	var TextareaControl = wp.components.TextareaControl;
	var SelectControl = wp.components.SelectControl;
	var ServerSideRender = wp.serverSideRender;

	registerBlockType( 'wm/social-care-bedarfscheck', {
		title: __( 'Pflege-Bedarfscheck (SGB XI)', 'wm-social-care-accessibility-hub' ),
		description: __( 'Zeigt gesetzliche Leistungsbeträge nach SGB XI für den gewählten Pflegegrad.', 'wm-social-care-accessibility-hub' ),
		category: 'widgets',
		icon: 'heart',
		attributes: {},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/social-care-bedarfscheck', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );

	registerBlockType( 'wm/leichte-sprache-card', {
		title: __( 'Leichte-Sprache-Karte', 'wm-social-care-accessibility-hub' ),
		description: __( 'Zeigt Text in einer Karte mit Mediopunkt-Trennung nach DIN SPEC 33429.', 'wm-social-care-accessibility-hub' ),
		category: 'widgets',
		icon: 'format-aside',
		attributes: {
		    "title": {
		        "type": "string",
		        "default": "Information in Leichter Sprache"
		    },
		    "pictogram": {
		        "type": "string",
		        "default": ""
		    },
		    "text": {
		        "type": "string",
		        "default": ""
		    }
		},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Block-Einstellungen', 'wm-social-care-accessibility-hub' ), initialOpen: true },
						el( TextControl, {
							label: __( 'Titel', 'wm-social-care-accessibility-hub' ),
							value: attributes['title'] || '',
							onChange: function ( v ) { var next = {}; next['title'] = v; setAttributes( next ); },
						} ),
						el( TextControl, {
							label: __( 'Piktogramm-Text (optional)', 'wm-social-care-accessibility-hub' ),
							value: attributes['pictogram'] || '',
							onChange: function ( v ) { var next = {}; next['pictogram'] = v; setAttributes( next ); },
						} ),
						el( TextareaControl, {
							label: __( 'Inhalt (Leichte Sprache)', 'wm-social-care-accessibility-hub' ),
							value: attributes['text'] || '',
							onChange: function ( v ) { var next = {}; next['text'] = v; setAttributes( next ); },
						} )
					)
				),
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/leichte-sprache-card', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );

	registerBlockType( 'wm/a11y-toolbar', {
		title: __( 'Barrierefreiheits-Toolbar', 'wm-social-care-accessibility-hub' ),
		description: __( 'Schaltflächen für Schriftgröße, Kontrastmodus und Vorlesefunktion.', 'wm-social-care-accessibility-hub' ),
		category: 'widgets',
		icon: 'universal-access-alt',
		attributes: {},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/a11y-toolbar', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );

	registerBlockType( 'wm/videothek-loesungswege', {
		title: __( 'Videothek Beispiel-Lösungswege', 'wm-social-care-accessibility-hub' ),
		description: __( 'Zeigt die acht eingebauten Beispiel-Lösungswege mit Leichter-Sprache-Zusammenfassung.', 'wm-social-care-accessibility-hub' ),
		category: 'widgets',
		icon: 'video-alt3',
		attributes: {},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/videothek-loesungswege', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );

	registerBlockType( 'wm/video-player', {
		title: __( 'Einzelner Lösungsweg-Player', 'wm-social-care-accessibility-hub' ),
		description: __( 'Zeigt einen einzelnen Beispiel-Lösungsweg anhand seiner ID (1-8).', 'wm-social-care-accessibility-hub' ),
		category: 'widgets',
		icon: 'controls-play',
		attributes: {
		    "id": {
		        "type": "string",
		        "default": "1"
		    }
		},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Block-Einstellungen', 'wm-social-care-accessibility-hub' ), initialOpen: true },
						el( SelectControl, {
							label: __( 'Beispiel-ID (1-8)', 'wm-social-care-accessibility-hub' ),
							value: attributes['id'] || '',
							options: [ { label: __( 'Beispiel 1', 'wm-social-care-accessibility-hub' ), value: '1' }, { label: __( 'Beispiel 2', 'wm-social-care-accessibility-hub' ), value: '2' }, { label: __( 'Beispiel 3', 'wm-social-care-accessibility-hub' ), value: '3' }, { label: __( 'Beispiel 4', 'wm-social-care-accessibility-hub' ), value: '4' }, { label: __( 'Beispiel 5', 'wm-social-care-accessibility-hub' ), value: '5' }, { label: __( 'Beispiel 6', 'wm-social-care-accessibility-hub' ), value: '6' }, { label: __( 'Beispiel 7', 'wm-social-care-accessibility-hub' ), value: '7' }, { label: __( 'Beispiel 8', 'wm-social-care-accessibility-hub' ), value: '8' } ],
							onChange: function ( v ) { var next = {}; next['id'] = v; setAttributes( next ); },
						} )
					)
				),
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/video-player', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );
} )( window.wp );
