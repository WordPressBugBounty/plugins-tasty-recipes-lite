import { useRef, useEffect, useCallback, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

const FOCUSABLE_SELECTOR = [
	'a[href]',
	'area[href]',
	'button:not([disabled])',
	'input:not([disabled]):not([type="hidden"])',
	'select:not([disabled])',
	'textarea:not([disabled])',
	'iframe',
	'[contenteditable="true"]',
	'[tabindex]:not([tabindex="-1"])',
].join( ',' );

let modalTitleCounter = 0;

const getFocusableElements = ( container ) =>
	[ ...container.querySelectorAll( FOCUSABLE_SELECTOR ) ].filter(
		( element ) => element.getClientRects().length > 0
	);

const trapTabKey = ( event, container ) => {
	const focusable = getFocusableElements( container );

	if ( focusable.length === 0 ) {
		event.preventDefault();
		container.focus();
		return;
	}

	const first = focusable[ 0 ];
	const last = focusable[ focusable.length - 1 ];
	const active = container.ownerDocument.activeElement;
	const isOutside = ! container.contains( active );

	if (
		event.shiftKey &&
		( active === first || active === container || isOutside )
	) {
		event.preventDefault();
		last.focus();
	} else if ( ! event.shiftKey && ( active === last || isOutside ) ) {
		event.preventDefault();
		first.focus();
	}
};

const useDialogFocus = ( open, containerRef ) => {
	useEffect( () => {
		if ( ! open || ! containerRef.current ) {
			return;
		}

		const container = containerRef.current;
		const previouslyFocused = container.ownerDocument.activeElement;
		const [ firstFocusable ] = getFocusableElements( container );

		( firstFocusable ?? container ).focus();

		return () => {
			if ( previouslyFocused && previouslyFocused.isConnected ) {
				previouslyFocused.focus();
			}
		};
	}, [ open, containerRef ] );
};

export const Modal = ( { modalData, closeModal, children } ) => {
	const { open, title, subtitle, id, xClickCallback } = modalData;
	const modalRef = useRef( null );
	const [ titleId ] = useState(
		() => `tasty-framework-modal-title-${ ++modalTitleCounter }`
	);

	useDialogFocus( open, modalRef );

	useEffect( () => {
		document.body.style.overflow = open ? 'hidden' : '';

		return () => {
			document.body.style.overflow = '';
		};
	}, [ open ] );

	useEffect( () => {
		const handleClickOutside = ( event ) => {
			if (
				modalRef.current &&
				! modalRef.current.contains( event.target )
			) {
				closeModal();
			}
		};

		const handleKeyDown = ( event ) => {
			if ( event.key === 'Escape' ) {
				closeModal();
				return;
			}

			if ( event.key === 'Tab' && modalRef.current ) {
				trapTabKey( event, modalRef.current );
			}
		};

		if ( open ) {
			document.addEventListener( 'mousedown', handleClickOutside );
			document.addEventListener( 'keydown', handleKeyDown );
		}

		// Cleanup listener when component unmounts or modal closes
		return () => {
			document.removeEventListener( 'mousedown', handleClickOutside );
			document.removeEventListener( 'keydown', handleKeyDown );
		};
	}, [ open, closeModal ] );

	const handleXClick = useCallback( () => {
		if ( xClickCallback ) {
			xClickCallback();
		}

		closeModal();
	}, [ xClickCallback, closeModal ] );

	if ( open ) {
		return (
			<section className="tasty-framework-modal tasty-open" id={ id }>
				<div
					className="tasty-framework-modal-container"
					ref={ modalRef }
					role="dialog"
					aria-modal="true"
					aria-labelledby={ titleId }
					tabIndex={ -1 }
				>
					{ ! modalData.disableClosing && (
						<button
							type="button"
							className="tasty-hide-modal tasty-framework-close-modal tasty-framework-modal-x"
							aria-label={ __( 'Close', 'tasty' ) }
							onClick={ handleXClick }
						></button>
					) }
					<div className="tasty-framework-modal-header">
						<h2 id={ titleId }>{ title }</h2>
						{ subtitle && (
							<p className="tasty-framework-modal-header-subtitle">
								{ subtitle }
							</p>
						) }
					</div>

					<div className="tasty-framework-modal-body">
						{ children }
					</div>
				</div>
			</section>
		);
	}

	return null;
};
