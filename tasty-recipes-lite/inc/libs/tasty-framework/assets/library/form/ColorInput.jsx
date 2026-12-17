// eslint-disable-next-line import/no-extraneous-dependencies
import ChromePicker from '@uiw/react-color-chrome';
import { useState, useRef, useEffect } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';
import { FormField } from './FormField';

const getSwatchLabel = ( label ) => {
	if ( ! label ) {
		return __( 'Open color picker', 'tasty' );
	}

	return sprintf(
		// translators: %s is the color field label.
		__( 'Open color picker for %s', 'tasty' ),
		label
	);
};

export const ColorInput = ( {
	id,
	label,
	name,
	disabled = false,
	variant = 'side-label',
	color,
	defaultColor = '',
	setColor,
	helper = '',
	onClick = () => {},
	...props
} ) => {
	const [ innerColor, setInnerColor ] = useState( () => {
		if ( ! color || color.length === 0 ) {
			return defaultColor;
		}

		return color;
	} );
	const [ isOpen, setIsOpen ] = useState( false );
	const wrapRef = useRef( null );
	const swatchRef = useRef( null );
	const pickerId = id ? `${ id }-picker` : undefined;

	// If the color changes to empty, set the inner color to the default color.
	useEffect( () => {
		setInnerColor( ! color || color.length === 0 ? defaultColor : color );
	}, [ color, defaultColor ] );

	// If the inner color is empty, set it to the default color.
	useEffect( () => {
		if ( ! innerColor || innerColor.length === 0 ) {
			setInnerColor( defaultColor );
		}
	}, [ innerColor, defaultColor ] );

	// Close the picker on a click outside the field (swatch, text input and popup).
	useEffect( () => {
		const handleClickOutside = ( event ) => {
			if (
				wrapRef.current &&
				! wrapRef.current.contains( event.target )
			) {
				setIsOpen( false );
			}
		};

		document.addEventListener( 'mousedown', handleClickOutside );
		return () =>
			document.removeEventListener( 'mousedown', handleClickOutside );
	}, [] );

	const handleKeyDown = ( event ) => {
		if ( event.key !== 'Escape' || ! isOpen ) {
			return;
		}

		event.stopPropagation();
		setIsOpen( false );
		swatchRef.current?.focus();
	};

	const handleFocusOut = ( event ) => {
		const nextFocus = event.relatedTarget;

		if ( nextFocus && ! wrapRef.current?.contains( nextFocus ) ) {
			setIsOpen( false );
		}
	};

	const handleChange = ( changeInnerColor ) => {
		return changeInnerColor.rgba.a >= 1
			? setColor( changeInnerColor.hex )
			: setColor( changeInnerColor.hexa );
	};

	return (
		<FormField
			id={ id }
			label={ label }
			helper={ helper }
			onClick={ onClick }
			variant={ variant }
			{...props}
		>
			{ /* eslint-disable-next-line jsx-a11y/no-static-element-interactions */ }
			<div
				className="tasty-color-wrap"
				ref={ wrapRef }
				onKeyDown={ handleKeyDown }
				onBlur={ handleFocusOut }
			>
				<button
					type="button"
					ref={ swatchRef }
					className="tasty-swatch"
					style={ { background: innerColor } }
					disabled={ disabled }
					aria-label={ getSwatchLabel( label ) }
					aria-expanded={ isOpen }
					aria-controls={ pickerId }
					onClick={ ( e ) => {
						e.preventDefault();

						if ( disabled ) {
							return;
						}
						setIsOpen( ( prevIsOpen ) => ! prevIsOpen );
					} }
				></button>
				<input
					type="text"
					id={ id }
					name={ name }
					value={ innerColor }
					disabled={ disabled }
					onChange={ ( e ) => {
						setInnerColor( e.target.value );

						if ( e.target.value !== defaultColor ) {
							setColor( e.target.value );
						}
					} }
				/>

				{ isOpen && (
					<div id={ pickerId } className="tasty-picker-popup">
						<ChromePicker
							color={ innerColor }
							onChange={ handleChange }
							showEyeDropper={ false }
							inputType="hexa"
						/>
					</div>
				) }
			</div>
		</FormField>
	);
};
