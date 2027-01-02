// File: GuestbookAdminElements.js
// Date: 2027-01-02
// Author: Gunnar Liden

// File content
// =============
//
// Functions to get identies, objects and hide elements for the application guestbook admin

// Hides the container element div for the admin login
function hideElementDivAdminLogin()
{
    getElementDivAdminLogin().style.display = 'none';

} // hideElementDivNamesEmailCode

// Displays the container element div for the admin login
function displayElementDivAdminLogin()
{
    getElementDivAdminLogin().style.display = 'block';

} // displayElementDivAdminLogin

// Returns the container element div for the admin login
function getElementDivAdminLogin()
{
    return document.getElementById(getIdDivAdminLogin());

} // getElementDivAdminLogin

// Returns the identity of the container div for the names, email and code
function getIdDivAdminLogin()
{
    return 'id_div_admin_names_email_code';

} // getIdDivAdminLogin

// Hides the container element div for the upload of the image
function hideElementDivUploadContainerTwo()
{
    getElementDivUploadContainerTwo().style.display = 'none';

} // hideElementDivUploadImage

// Displays the container element div for the upload of the image
function displayElementDivUploadContainerTwo()
{
    getElementDivUploadContainerTwo().style.display = 'block';

} // displayElementDivUploadImage

// Returns the container element div for the upload of the image
function getElementDivUploadContainerTwo()
{
    return document.getElementById(getIdDivUploadContainerTwo());

} // getElementDivUploadImage

// Returns the identity of the container div for the upload of the image
function getIdDivUploadContainerTwo()
{
    return 'id_div_upload_container_part_two';

} // getIdDivUploadImage

// Hides the container element div for the upload of the texts
function hideElementDivAdminTexts()
{
    getElementDivAdminTexts().style.display = 'none';

} // hideElementDivUploadTexts

// Displays the container element div for the upload of the texts
function displayElementDivAdminTexts()
{
    getElementDivAdminTexts().style.display = 'block';

} // displayElementDivUploadTexts

// Returns the container element div for the upload of the texts
function getElementDivAdminTexts()
{
    return document.getElementById(getIdDivAdminTexts());

} // getElementDivUploadTexts

// Returns the identity of the container div for the upload of the texts
function getIdDivAdminTexts()
{
    return 'id_div_admin_texts';

} // getIdDivUploadTexts

// Hides the container element div for the input of the code
function hideElementDivInputCode()
{
    getElementDivInputCode().style.display = 'none';

} // hideElementDivInputCode

// Displays the container element div for the input of the code
function displayElementDivInputCode()
{
    getElementDivInputCode().style.display = 'block';

} // displayElementDivInputCode

// Sets the background color to valid (code)
function setBackgroundColorValidElementDivInputCode()
{
    getElementDivInputCode().style.background = 'white';

} // setBackgroundColorValidElementDivInputCode

// Sets the background color to invalid (code)
function setBackgroundColorInvalidElementDivInputCode()
{
    getElementDivInputCode().style.background = 'red';

} // setBackgroundColorInvalidElementDivInputCode

// Returns the container element div for the input of the code
function getElementDivInputCode()
{
    return document.getElementById(getIdDivInputCode());

} // getElementDivInputCode

// Returns the identity of the container div for the input of the code
function getIdDivInputCode()
{
    return 'id_div_admin_code';

} // getIdDivInputCode

// Hides the container element div for the button send code
function hideElementDivButtonEditRecord()
{
    getElementDivButtonEditRecord().style.display = 'none';

} // hideElementDivButtonSendCode

// Displays the container element div for the button send code
function displayElementDivButtonEditRecord()
{
    getElementDivButtonEditRecord().style.display = 'block';

} // displayElementDivButtonSendCode

// Returns the container element div for the button send code
function getElementDivButtonEditRecord()
{
    return document.getElementById(getIdDivButtonEditRecord());

} // getElementDivButtonSendCode

// Returns the identity of the container div for the button send code
function getIdDivButtonEditRecord()
{
    return 'id_div_admin_button_edit';

} // getIdDivButtonSendCode

// Hides the container element div for the upload icon
function hideElementDivImageAdminIcon()
{
    getElementDivImageAdminIcon().style.display = 'none';

} // hideElementDivImageUploadIcon

// Displays the container element div for the upload icon
function displayElementDivImageAdminIcon()
{
    getElementDivImageAdminIcon().style.display = 'block';

} // displayElementDivImageUploadIcon

// Returns the container element div for the upload icon
function getElementDivImageAdminIcon()
{
    return document.getElementById(getIdDivImageAdminIcon());

} // getElementDivImageUploadIcon

// Returns the identity of the container div for the upload icon
function getIdDivImageAdminIcon()
{
    return 'id_div_admin_icon';

} // getIdDivImageUploadIcon

// Returns the container element <div> continer for the JazzUploadImage object
function getElementDivUploadFileImage()
{
    return document.getElementById(getIdDivUploadFileImage());

} // getElementDivUploadFileImage

// Returns the identity of the <div> continer for the JazzUploadImage object
function getIdDivUploadFileImage()
{
    return 'id_div_upload_input_file_image';

} // getIdDivUploadFileImage

// Hides the container element div for the buttons container part two
function hideElementDivAdminButtonBackForwardTwo()
{
    getElementDivAdminButtonBackForwardTwo().style.display = 'none';

} // hideElementDivUploadButtonBackForwardTwo

// Displays the container element div for the buttons container part two
function displayElementDivAdminButtonBackForwardTwo()
{
    getElementDivAdminButtonBackForwardTwo().style.display = 'block';

} // displayElementDivUploadButtonBackForwardTwo

// Returns the container element div for the buttons container part two
function getElementDivAdminButtonBackForwardTwo()
{
    return document.getElementById(getIdDivAdminButtonBackForwardTwo());

} // getElementDivUploadButtonBackForwardTwo

// Returns the identity of the container div for the buttons container part two
function getIdDivAdminButtonBackForwardTwo()
{
    return 'id_div_admin_button_back_forward_part_two';

} // getIdDivUploadButtonBackForwardTwo

// Returns the container element div for the button back part two
function getElementDivAdminButtonBackTwo()
{
    return document.getElementById(getIdDivAdminButtonBackTwo());

} // getElementDivUploadButtonBackTwo

// Returns the identity of the container div for the button back part two
function getIdDivAdminButtonBackTwo()
{
    return 'id_div_admin_button_back_part_two';

} // getIdDivUploadButtonBackTwo

// Returns the container element div for the button forward part two
function getElementDivAdminButtonForwardTwo()
{
    return document.getElementById(getIdDivAdminButtonForwardTwo());

} // getElementDivUploadButtonForwardTwo

// Returns the container element div for the buttons container part three
function getElementDivUploadButtonBackForwardThree()
{
    return document.getElementById(getIdDivUploadButtonBackForwardThree());

} // getElementDivUploadButtonBackForwardThree

// Hides the container element div for the button forward container part two
function hideElementDivAdminButtonBackTwo()
{
    getElementDivAdminButtonBackTwo().style.display = 'none';

} // hideElementDivUploadButtonBackTwo

// Displays the container element div for the button forward container part two
function displayElementDivAdminButtonBackTwo()
{
    getElementDivAdminButtonBackTwo().style.display = 'block';

} // displayElementDivUploadButtonBackTwo

// Returns the container element div for the button forward container part two
function getElementDivAdminButtonBackTwo()
{
    return document.getElementById(getIdDivAdminButtonBackTwo());

} // getElementDivUploadButtonBackTwo

// Returns the identity of the container div for the button forward container part two
function getIdDivAdminButtonBackTwo()
{
    return 'id_div_admin_button_back_part_two';

} // getIdDivUploadButtonBackTwo

// Hides the container element div for the button forward container part two
function hideElementDivAdminButtonForwardTwo()
{
    getElementDivAdminButtonForwardTwo().style.display = 'none';

} // hideElementDivUploadButtonForwardTwo

// Displays the container element div for the button forward container part two
function displayElementDivAdminButtonForwardTwo()
{
    getElementDivAdminButtonForwardTwo().style.display = 'block';

} // displayElementDivUploadButtonForwardTwo

// Returns the container element div for the button forward container part two
function getElementDivAdminButtonForwardTwo()
{
    return document.getElementById(getIdDivAdminButtonForwardTwo());

} // getElementDivUploadButtonForwardTwo

// Returns the identity of the container div for the button forward container part two
function getIdDivAdminButtonForwardTwo()
{
    return 'id_div_admin_button_forward_part_two';

} // getIdDivUploadButtonForwardTwo

// Hides the container element div for the button back container part three
function hideElementDivUploadButtonBackThree()
{
    getElementDivUploadButtonBackThree().style.display = 'none';

} // hideElementDivUploadButtonBackThree

// Displays the container element div for the button back container part three
function displayElementDivUploadButtonBackThree()
{
    getElementDivUploadButtonBackThree().style.display = 'block';

} // displayElementDivUploadButtonBackThree

// Returns the container element div for the button back container part three
function getElementDivUploadButtonBackThree()
{
    return document.getElementById(getIdDivUploadButtonBackThree());

} // getElementDivUploadButtonBackThree

// Returns the identity of the container div for the button back container part three
function getIdDivUploadButtonBackThree()
{
    return 'id_div_admin_button_back_part_three';

} // getIdDivUploadButtonBackThree

// Hides the container element div for the button forward container part three
function hideElementDivAdminButtonForwardThree()
{
    getElementDivAdminButtonForwardThree().style.display = 'none';

} // hideElementDivUploadButtonForwardThree

// Displays the container element div for the button forward container part three
function displayElementDivAdminButtonForwardThree()
{
    getElementDivAdminButtonForwardThree().style.display = 'block';

} // displayElementDivUploadButtonForwardThree

// Returns the container element div for the button forward container part three
function getElementDivAdminButtonForwardThree()
{
    return document.getElementById(getIdDivAdminButtonForwardThree());

} // getElementDivUploadButtonForwardThree

// Returns the identity of the container div for the button forward container part three
function getIdDivAdminButtonForwardThree()
{
    return 'id_div_admin_button_forward_part_three';

} // getIdDivUploadButtonForwardThree

// Returns the div element for the upload application title
function getElementDivUploadGuestbookTitle()
{
    return document.getElementById(getIdDivUploadGuestbookTitle());

} // getElementDivUploadGuestbookTitle

// Returns the div identity for the upload application title
function getIdDivUploadGuestbookTitle()
{
    return 'id_div_guestbook_title';

} // getIdDivUploadGuestbookTitle

// Hides the container element div for the text box remark
function hideDivAdminTextsRemark()
{
    getElementDivAdminTextsRemark().style.display = 'none';

} // hideDivUploadTextsRemark

// Returns the div element for the text box remark
function getElementDivAdminTextsRemark()
{
    return document.getElementById(getIdDivAdminTextsRemark());

} // getElementDivUploadTextsRemark

// Returns the div identity for the text box remark
function getIdDivAdminTextsRemark()
{
    return 'id_div_admin_texts_remark';

} // getIdDivUploadTextsRemark

// Hides the container element div for search of record
function hideElementDivSearchRecordContainer()
{
    getElementDivSearchRecordContainer().style.display = 'none';

} // hideElementDivSearchRecordContainer

// Displays the container element div for search of record
function displayElementDivSearchRecordContainer()
{
    getElementDivSearchRecordContainer().style.display = 'block';

} // displayElementDivSearchRecordContainer

// Returns the container element div for search of record
function getElementDivSearchRecordContainer()
{
    return document.getElementById(getIdDivSearchRecordContainer());

} // getElementDivSearchRecordContainer

// Returns the identity of the container div for search of record
function getIdDivSearchRecordContainer()
{
    return 'id_div_container_search_record';

} // getIdDivSearchRecordContainer

// Hides the container element div for search of record
function hideElementDivSearchButton()
{
    getElementDivSearchButton().style.display = 'none';

} // hideElementDivSearchButton

// Displays the container element div for search of record
function displayElementDivSearchButton()
{
    getElementDivSearchButton().style.display = 'block';

} // displayElementDivSearchButton

// Returns the container element div for search of record
function getElementDivSearchButton()
{
    return document.getElementById(getIdDivSearchButton());

} // getElementDivSearchButton

// Returns the identity of the search button
function getIdDivSearchButton()
{
    return 'id_div_button_search';

} // getIdDivSearchButton

// Hides the container element div for the contact last record textbook
function hideElementDivContactTextBoxLastRecord()
{
    getElementDivContactTextBoxLastRecord().style.display = 'none';

} // hideElementDivContactTextBoxLastRecord

// Displays the container element div for the contact last record textbook
function displayElementDivContactTextBoxLastRecord()
{
    getElementDivContactTextBoxLastRecord().style.display = 'block';

} // displayElementDivContactTextBoxLastRecord

// Returns the container element div for the contact last record textbook
function getElementDivContactTextBoxLastRecord()
{
    return document.getElementById(getIdDivContactTextBoxLastRecord());

} // getElementDivContactTextBoxLastRecord

// Returns the identity of the container div for the contact last record textbook
function getIdDivContactTextBoxLastRecord()
{
    return 'id_div_contact_textbox_last_rec';

} // getIdDivContactTextBoxLastRecord

// Hides the container element div for the contact text area
function hideElementDivContactMessageTextArea()
{
    getElementDivContactMessageTextArea().style.display = 'none';

} // hideElementDivContactMessageTextArea

// Displays the container element div for the contact text area
function displayElementDivContactMessageTextArea()
{
    getElementDivContactMessageTextArea().style.display = 'block';

} // displayElementDivContactMessageTextArea

// Returns the container element div for the contact text area
function getElementDivContactMessageTextArea()
{
    return document.getElementById(getIdDivContactMessageTextArea());

} // getElementDivContactMessageTextArea

// Returns the identity of the container div for the contact text area
function getIdDivContactMessageTextArea()
{
    return 'id_div_contact_textarea_message';

} // getIdDivContactMessageTextArea

// Hides the container element div for the contact send button
function hideElementDivContactSendButton()
{
    getElementDivContactSendButton().style.display = 'none';

} // hideElementDivContactSendButton

// Displays the container element div for the contact send button
function displayElementDivContactSendButton()
{
    getElementDivContactSendButton().style.display = 'block';

} // displayElementDivContactSendButton

// Returns the container element div for the contact send button
function getElementDivContactSendButton()
{
    return document.getElementById(getIdDivContactSendButton());

} // getElementDivContactSendButton

// Returns the identity of the container div for the contact send button
function getIdDivContactSendButton()
{
    return 'id_div_contact_button_send';

} // getIdDivContactSendButton

// Hides the container element div for the upload texts concert control
function hideElementDivAdminTextsConcert()
{
    getElementDivAdminTextsConcert().style.display = 'none';

} // hideElementDivUploadTextsConcert

// Displays the container element div for the upload texts concert control
function displayElementDivAdminTextsConcert()
{
    getElementDivAdminTextsConcert().style.display = 'block';

} // displayElementDivUploadTextsConcert

// Returns the container element div for the upload texts concert control
function getElementDivAdminTextsConcert()
{
    return document.getElementById(getIdDivAdminTextsConcert());

} // getElementDivUploadTextsConcert

// Returns the identity of the container div for the upload texts concert control
function getIdDivAdminTextsConcert()
{
    return 'id_div_admin_texts_concert';

} // getIdDivUploadTextsConcert

// Returns the container element div for the guestbook admin main page
function getElementDivGuestbookAdminPage()
{
    var elements_array = document.getElementsByClassName(getClassDivGuestbookAdminPage());

    if (elements_array.length != 1)
    {
        alert("getElementDivGuestbookAdminPage Programming error get array with a given class name for admin page");

        return null;
    }
    
    return elements_array[0];

} // getElementDivGuestbookAdminPage

// Returns the class for the container div for the guestbook admin main page
function getClassDivGuestbookAdminPage()
{
    return 'cl_admin_page';

} // getClassDivGuestbookAdminPage

// Returns the div group element jazz guests grid list container
function getElementDivJazzGuestsGridListContainer()
{
    return document.getElementById(getIdDivJazzGuestsGridListContainer());

} // getElementDivJazzGuestsGridListContainer

// Returns the identity of the div group jazz guests grid list container
function getIdDivJazzGuestsGridListContainer()
{
    return 'id_div_jazz_guests_grid_list_container';

} // getIdDivJazzGuestsGridListContainer

// Hides the element button edit record
function hideElementEditRecordButton()
{
    getElementEditRecordButton().style.display = 'none';

} // hideElementEditRecordButton

// Displays the element button edit record
function displayElementEditRecordButton()
{
    getElementEditRecordButton().style.display = 'block';

} // displayElementEditRecordButton

// Returns the element button edit record
function getElementEditRecordButton()
{
    return document.getElementById(getIdEditRecordButton());

} // getElementEditRecordButton

// Returns the identity of the element button edit record
function getIdEditRecordButton()
{
    return 'id_admin_button_edit';

} // getIdEditRecordButton

// Returns the textbox element search string
function getElementSearchTextBox()
{
    return document.getElementById(getIdSearchTextBox());

} // getElementSearchTextBox

// Returns the identity of the textbox element search string
function getIdSearchTextBox()
{
    return 'id_string_search_record';

} // getIdSearchTextBox
