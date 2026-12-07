if ( !window.USC ) { window.USC = {}; }
( function () {

    var r_hasDigits = /\d+/;
    var r_nonDigits = /\D/g;
    var r_startOne = /^1/g;
    var r_format = /(\d{0,3})(\d{0,3})(\d{0,4})/;
    var r_endDash = /-+$/;

    /**
     * When the input changes value, ensure the phone number is correctly formatted.
     */
    function PhoneFormat() {
        if ( this.value && r_hasDigits.test( this.value ) ) {
            // Clean the input.
            this.value = formatPhoneNumber( this.value );                

            if ( this.value.length <= 6 ) {
                var cursorIndex = this.value.indexOf( ')' );
                this.setSelectionRange( cursorIndex, cursorIndex )
            }
        } else {
            // Prevent invalid values.
            this.value = ""
        }
    }

    /**
     * Format a string of text to NANP format.
     * @param {string} text
     */
    function formatPhoneNumber( text ) {
        return (  (  text || "" )
            // Digits only.
            .replace( r_nonDigits, '' )
            // Trim off any 1's at the start.
            .replace( r_startOne, '' )
            // Format the number.
            .replace( r_format, '($1) $2-$3' )
            // Trim off any dashes at the end.
            .replace( r_endDash, '' )
            // No longer than 14 digits.
            .substring( 0, 14 )
        );
    }

    /** Initliaze the phone formating controls. */
    function formatPhoneInputs () {
        // Wire up all inputs that need it.
        var inputs = document.querySelectorAll( '.phone-mask' );
        for ( var i = 0; i < inputs.length; i++ ) {
            var input = inputs[i];

            if ( !input.$phoneFormat ) {
                input.addEventListener( 'input', PhoneFormat );
                input.$phoneFormat = true;
            }

            PhoneFormat.call( input );
        }
    }

    // Run on load.
    formatPhoneInputs();

	/**
	 * Public method.
	 */
	window.USC.phoneFormat = PhoneFormat;

    /**
	 * Public method.
	 */
    window.USC.formatPhoneInputs = formatPhoneInputs;

    /**
     * Public method.
     */
    window.USC.formatPhoneNumber = formatPhoneNumber;


    if ( window.register ) {
        window.register( 'usc/p/phone-format' );
    }
} )();