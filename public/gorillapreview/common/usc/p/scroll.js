// Scroll Polyfills
( function () {
	if ( !Element.prototype.scrollParent ) {
		// Find the first scrollable parent element.
		Element.prototype.scrollParent = function () {
			var el = this.parentNode,
				doc = this.ownerDocument,
				wn = doc && doc.defaultView;
			while ( wn && el ) {
				if ( !el.parentNode || el.parentNode === doc.body || el.parentNode === doc.documentElement || el.parentNode === doc || el.parentNode === doc.defaultView ) {
					return null;
				} else if ( el.isScrollable() ) {
					return el;
				}
				el = el.parentNode;
			}
			return null;
		};
	}

	if ( !Element.prototype.isScrollable ) {
		// Check if the element is actually overflowing and triggering a scrollable area
		Element.prototype.isScrollable = function () {
			var doc = this.ownerDocument,
				wn = doc && doc.defaultView;
			var prop = wn.getComputedStyle( this ).getPropertyValue( 'overflow' );

			if ( !prop || prop === "visible" )
				return false;

			var overflowing = this.clientWidth < this.scrollWidth || this.clientHeight < this.scrollHeight;
			return overflowing;
		};
	}

	if ( !Element.prototype.scrollTo ) {
		// Same as the Window.scrollTo method but for an element.
		Element.prototype.scrollTo = function ( x, y ) {
			this.scrollLeft = x;
			this.scrollTop = y;
		};
	}

	if ( !Element.prototype.scrolling ) {
		/**
		 * Smooth scrollBy with a named duration.
		 * 
		 * @param {number} x
		 * @param {number} y
		 * @param {number} duration
		 * @param {Function} callback
		 * @param {boolean} persistent
		 */
		Element.prototype.scrolling = function ( x, y, duration, callback, persistent ) {
			if ( !x && !y ) {
				// Handle any callback.
				if ( callback ) {
					try { callback.call( this ); }
					catch ( ex ) { ; }
				}
				return;
			}

			// Get the window so we can handle the animation frames.
			var wn;
			if ( this.cancelAnimationFrame ) {
				wn = this;
			} else {
				wn = this.ownerDocument.defaultView;
			}
			if ( !wn ) {
				return;
			}

			// Cancel any existing animation.
			if ( this.$scrolling && this.$scrolling.frame ) {
				wn.cancelAnimationFrame( this.$scrolling.frame );

				// A persistant scroll will take any remaining scroll and add it to the new scroll.
				if ( persistent ) {
					var last = this.$scrolling;
					var remainingX = last.diffX - ( ( this.pageXOffset || this.scrollLeft || 0 ) - last.startX );
					var remainingY = last.diffY - ( ( this.pageYOffset || this.scrollTop || 0 ) - last.startY );
					if ( remainingX ) {
						x += remainingX;
					}
					if ( remainingY ) {
						y += remainingY;
					}
				}
			}
			delete this.$scrolling;

			// Define the scrolling options.
			var opt = {
				startX: this.pageXOffset || this.scrollLeft || 0,
				startY: this.pageYOffset || this.scrollTop || 0,
				diffX: x,
				diffY: y,
				dur: duration || Math.min( 500, Math.max( 250, Math.abs( y / 4 ) ) ),
				frame: 0,
				style: this.constructor === Window ? wn.document.documentElement.style : this.style
			};

			if ( callback && typeof callback === 'function' ) {
				opt.callback = callback;
			}

			// Are we trying to move past the start?
			if ( opt.diffY < 0 && opt.startY === 0 ) {
				opt.diffY = 0;
			}
			if ( opt.diffX < 0 && opt.startX === 0 ) {
				opt.diffX = 0;
			}
			if ( !opt.diffY && !opt.diffX ) {
				// Handle any callback.
				if ( opt.callback ) {
					try { opt.callback.call( this ); }
					catch ( ex ) { ; }
				}
				opt = null;
				return;
			}

			if ( opt.dur < 0 ) {
				x = opt.diffX + opt.startX;
				y = opt.diffY + opt.startY;
				this.scrollTo( x, y );
				return;
			}

			this.$scrolling = opt;

			// Animation function.
			var fn = function ( timestamp ) {
				var diff, percent, x, y,
					opt = this.$scrolling;

				if ( !opt.begin ) {
					// Initialize the start time.
					opt.begin = timestamp;
					if ( opt.style ) {
						// Disable smooth scrolling as it doesn't allow for a specified duration.
						opt.style.setProperty( 'scroll-behavior', 'auto' );
					}
				} else {
					// How far along?
					diff = ( timestamp - opt.begin );
					percent = Math.min( 1, diff / opt.dur );
					// Swing easing.
					percent = 0.5 - Math.cos( percent * Math.PI ) / 2;
					x = ( percent * opt.diffX ) + opt.startX;
					y = ( percent * opt.diffY ) + opt.startY;

					// Set the scroll position.
					this.scrollTo( x, y );

					// We're done.
					if ( percent === 1 ) {
						if ( opt.style ) {
							// Clear the inline scroll behavior property.
							opt.style.removeProperty( 'scroll-behavior' );
							// Clear the reference to the DOM style collection.
							delete opt.style;
						}

						// Handle any callback.
						if ( opt.callback ) {
							try { opt.callback.call( this ); }
							catch ( ex ) { ; }
						}
						delete this.$scrolling;
						return;
					}
				}
				this.$scrolling.frame = wn.requestAnimationFrame( fn );
			}.bind( this );

			// Start the new animation.
			this.$scrolling.frame = wn.requestAnimationFrame( fn );
		};
	}
	if ( !Window.prototype.scrolling ) {
		// Add the scrolling function to the window as well.
		Window.prototype.scrolling = Element.prototype.scrolling;
	}

	if ( !Document.prototype.getFixedElements ) {
		// Get all fixed elements on the page.
		Document.prototype.getFixedElements = function () {
			var el, style, position,
				// Only bother to check these tags if they have a fixed position.
				elements = this.querySelectorAll( "aside,div,header,nav,ul" ),
				fixed = [];
			for ( var i = 0; i < elements.length; i++ ) {
				el = elements[i];
				style = getComputedStyle( el );
				position = style.getPropertyValue( 'position' );
				if ( position === 'fixed' || position === 'sticky' )
					fixed.push( el );
			}
			return fixed;
		}
	};

	if ( !Document.prototype.fixedOffset ) {
		// How much room do we need for any fixed "sticky" header nav.
		Document.prototype.fixedOffset = function ( offscreen ) {
			var bounds, el, styles,
				width = this.documentElement.clientWidth / 2,
				fixed = this.getFixedElements(),
				offset = 0;
			for ( var i = 0; i < fixed.length; i++ ) {
				el = fixed[i];
				styles = getComputedStyle( el );

				if ( styles.opacity === '0' || styles.visibility === 'hidden' || styles.display === 'none' )
					// Skip over invisible elements.
					continue;

				bounds = el.getBoundingClientRect();
				if ( ( bounds.top === 0 || offscreen ) &&
					bounds.left === 0 &&
					bounds.width > width &&
					bounds.height > offset &&
					// Make sure it's not a full screen menu.
					bounds.height !== window.innerHeight ) {
					// If the element is at the top of the page, and is wider than half of the viewport.
					offset = bounds.height;
				}
			}
			return offset;
		};
	}

	if ( !Element.prototype.scrollIntoViewport ) {
		// Smoothly scroll an element into view.
		Element.prototype.scrollIntoViewport = function ( options ) {
			// Start with the element dimensions.
			var domRect = this.getBoundingClientRect();
			var bounds = {
				top: domRect.top,
				right: domRect.right,
				bottom: domRect.bottom,
				left: domRect.left,
				width: domRect.width,
				height: domRect.height
			};

			// If an explicit height was defined, use it.
			if ( options && options.height ) {
				bounds.height = options.height;
				bounds.bottom = bounds.top + bounds.height;
			}

			// If we have an invisible element.
			if ( bounds.height === 0 && bounds.top === 0 ) {
				// Try the element just before.
				var before = this.previousElementSibling && this.previousElementSibling.getBoundingClientRect();
				var after;
				if ( before && before.height ) {
					bounds = {
						top: before.bottom + 1,
						right: before.right,
						bottom: before.bottom + 2,
						left: before.left,
						width: before.width,
						height: 1
					};
				} else {
					after = this.nextElementSibling && this.nextElementSibling.getBoundingClientRect();
				}
				// Try the element just after.
				if ( after && after.height ) {
					bounds = {
						top: after.top - 2,
						right: after.right,
						bottom: after.top - 1,
						left: after.left,
						width: after.width,
						height: 1
					};
				} else if ( !bounds ) {
					// Try the parent.
					bounds = this.parentNode.getBoundingClientRect();
					if ( !bounds.height ) {
						// Not visible.
						return;
					}
				}
			} else if ( bounds.height === 0 && this.nodeName === 'INPUT' ) {
				// Try the parent.
				bounds = this.parentNode.getBoundingClientRect();
				if ( !bounds.height ) {
					// Not visible.
					return;
				}
			}

			// Get the container that will be scrolled.
			var container = options && options.container;
			if ( container === false ) {
				// Force a document scroll.
			} else if ( !container ) {
				// Get the nearest parent scroll element.
				container = this.scrollParent();
				// Otherwise it's a document scroll
			} else if ( !container.ownerDocument ) {
				console.error( 'Invalid container', container );
				return;
			} else if ( !container.contains( this ) ) {
				console.error( 'Element not found in container', this, container );
				return;
			}

			// Get the height and position of the container.
			var view = {};
			if ( container ) {
				view.height = container.clientHeight;
				if ( !view.height ) { return; }
				view.width = container.clientWidth;
				var rect = container.getBoundingClientRect();
				view.top = rect.top;
				view.left = rect.left;
				view.topOffset = 0;
			} else {
				var doc = this.ownerDocument;
				if ( !doc || !doc.documentElement ) {
					return;
				}
				view.height = doc.documentElement.clientHeight;
				view.width = doc.documentElement.clientWidth;
				view.top = 0;
				view.left = 0;
				if ( options && options.fixed ) {
					view.topOffset = doc.fixedOffset();
				} else {
					view.topOffset = 0;
				}
			}

			// Get the margin for the scroll calculations.
			var margin = ( options && options.margin ) || 0;

			var y = 0;
			if ( options && options.top ) {
				// Always scroll to the top of the element.
				y = bounds.top - view.topOffset - view.top - margin;
			} else if ( bounds.top > ( view.top + view.height ) ) {
				// The top is below the container or view.

				if ( bounds.height > view.height - 1 ) {
					// The element is taller than the container or view, anchor to the top.
					y = bounds.top - view.topOffset - view.top - margin;
				} else {
					// Otherwise scroll the bottom into view.
					y = bounds.bottom - view.top - view.height + margin;
				}
			} else if ( bounds.bottom < ( view.top + view.topOffset + margin ) ) {
				// The bottom is above the container or view.

				if ( bounds.height > view.height - 1 ) {
					// The element is taller than the container or view, anchor to the bottom.
					y = bounds.bottom - view.top - view.height + margin;
				} else {
					// Otherwise scroll the top into view.
					y = bounds.top - view.topOffset - view.top - margin;
				}
			}

			var x = 0;
			if ( bounds.left > ( view.left + view.width ) ) {
				// The left is after the container or view.

				if ( bounds.width > view.width - 1 ) {
					// The element is wider than the container or view, anchor to the left.
					x = bounds.left - view.left - margin;
				} else {
					// Otherwise scroll the right into view.
					x = bounds.right - view.left - view.width + margin;
				}
			} else if ( bounds.right < ( view.left + margin ) ) {
				// The right is before the container or view.

				if ( bounds.width > view.width - 1 ) {
					// The element is taller than the container or view, anchor to the right.
					x = bounds.right - view.left - view.width + margin;
				} else {
					// Otherwise scroll the left into view.
					x = bounds.left - view.left - margin;
				}
			}

			// Activate the scrolling.
			var duration;
			if ( options && options.instant ) {
				duration = -1;
			} else {
				duration = options && options.duration;
			}
			var callback = options && options.callback;
			( container || this.ownerDocument.defaultView ).scrolling( x, y, duration, callback );
		};
	}

	if ( window.register ) {
		window.register( "usc/p/scroll" );
	}
} )();