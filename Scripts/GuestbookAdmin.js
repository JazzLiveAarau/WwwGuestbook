// File: GuestbookAdmin.js
// Date: 2027-01-02
// Author: Gunnar Lidén

// Inhalt
// =============
//
// Main functions for the application guestbook admin

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Global Parameters /////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// Parameter telling if the administrator has selected a guestbook record to edit
var g_active_guestbook_xml_record_number = null;

// Returns true if a guestbook record has been selected for editing
function editRecordSelected(){ return g_active_guestbook_xml_record_number !== null; }

// Sets the selected guestbook record number for editing to false (no record selected)
function editRecordSetSelectedToFalse()
{
    g_active_guestbook_xml_record_number = null;
    // g_edit_record_button.setCaption(GuestStr.captionButtonEditRecordPrompt());
    
} // editRecordSetSelectedToFalse

// Sets the selected guestbook record number for editing
function editRecordSetSelectedNumber(i_record_number)
{
    g_active_guestbook_xml_record_number = i_record_number;

    //QQQ g_edit_record_button.setCaption(GuestStr.captionButtonEditRecord() + i_record_number.toString());

} // editRecordSetSelectedNumber

// Array guestbook admin names for the dropdown
var g_admin_name_array = null;

// Array guestbook admin emails for the dropdown
var g_admin_email_array = null;

// Guestbook admin name and email
var g_guestbook_admin_name = '';
var g_guestbook_admin_email = '';

// Instance of GuestbookData that holds all the data for one guestbook entry
var g_guestbook_data = null;

// Object JazzUploadImage control defined in WwwControls
var g_upload_image_object = null;

var g_email_secure = 'guestbook@jazzliveaarau.ch';

// Array of jazz guest record numbers to be displayed
// Only guest images that can be published are in this array
var g_jazz_guests_grid_rec_number_array = null;

// Array of JazzGuest records to be displayed
var g_display_guest_records = null;

// Instance of class AdminWindow handling the title and infor for the active window
var g_admin_window = null;  

// Flag telling if one image has been uploaded
var g_one_image_is_uploaded = false;

// Flag telling if the user or administrator edits record
var g_edit_record_mode = false;

// Set flag telling if the user or administrator edits record to true
function setEditRecordModeToTrue(){ g_edit_record_mode = true; }

// Set flag telling if the user or administrator edits record to false
function setEditRecordModeToFalse(){ g_edit_record_mode = false; }

// Returns true if the mode is 'Edit of a record'
function getEditRecordMode(){ return g_edit_record_mode; }

// Instance of class JazzGuestSearch
var g_jazz_guests_search_object = null;

// Object holding XML data from the search
var g_guests_search_xml = null;

// For debug to file www/JazzGuests/Debug/GuestbookDebug.txt
var g_debug_to_file = null;

var g_make_debug_to_files = false;

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Global Parameters ///////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Main Functions ////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// Initialization for Guestbook Admin
// 1. Load objects JazzGuests.xml and JazzGuestsUploaded.xml. 
//    Call of loadAllXmlObjectsForAdminAndUpload
// 3. Create the UtilLock object. The functions of this call is used to lock and unlock
//    the files JazzGuests.xml and JazzGuestsUploaded.xml.
// 4. Set the edit recor mode to true
//    Call of setEditRecordModeToTrue
function initGuestbookAdmin()
{
    g_load_for_guestbook_admin = true; // Determines which callback function will be used after loading all XML objects

    loadAllXmlObjectsForAdminAndUpload();

    initJazzGuestsLockUnlock();

    setEditRecordModeToTrue();

    if (g_make_debug_to_files)
    {
        alert("initGuestbookAdmin Debug files will be initialized");

        UtilServer.initDebugFile('GuestbookAdmin'); 

        g_debug_to_file = new DebugToFile();

        g_debug_is_initialized = true;
    }

} // initGuestbookAdmin

// All XML objects have been created
function callbackAllXmlObjectsCreatedForAdmin()
{
    g_guestbook_data = new GuestbookData();

    setAdminNameEmailDropdownArrays();

    createAdminControls();

    g_edit_record_button.setCaption(GuestStr.captionButtonEditRecordPrompt()); // Actually not used any longer

    hideElementEditRecordButton();

    hideElementDivUploadContainerTwo();

    // Alternative to instructions with text
    hideElementDivImageAdminIcon();

    hideElementDivAdminTexts();

    hideElementDivAdminButtonForwardTwo();

    hideElementDivAdminButtonForwardThree();

    hideElementDivInputCode();

    hideElementDivButtonEditRecord();

    hideElementDivSearchButton();

    hideElementDivSearchRecordContainer();

    // TODO Replace some of the below variables/functions with global variables in GuestbookCommon.js

    var upload_path = 'https://jazzliveaarau.ch/JazzGuests/Uploaded/';

    var upload_file_name = 'Image_' + UtilDate.getTimeStamp();

    // The extension will be defined by the image file that the user selected
    var upload_file_extension = ''; 

    var image_max_size_mb = 9.5; // TODO After compress with different images more than once the wrong picture may appear

    debugGuestbookAdmin("callbackAllXmlObjectsCreatedForUpload Maximum MByte image size: ", image_max_size_mb);

    // 20241111 var default_img = 'https://jazzliveaarau.ch/Guestbook/Icons/default_upload_image.jpg';

    var default_img = 'Icons/default_upload_image.jpg';

    var caption_select_img = 'Bild wählen';

    var input_data = new JazzUploadImageInput(upload_file_name, upload_file_extension, upload_path, 
            image_max_size_mb, default_img, caption_select_img, eventImageIsUploaded, eventUserselectedImage);

    g_upload_image_object = new JazzUploadImage(getIdDivUploadFileImage(), input_data);

    g_admin_window = new AdminWindow(getElementDivUploadGuestbookTitle());

    JazzUploadImage.initDebugFile();

    UtilImage.initDebugFile();

    editRecordSetSelectedToFalse();

    createSearchJazzGuestXmlObject();

} // callbackAllXmlObjectsCreatedForAdmin

// Creates the XML object for searching JazzGuests.xml records.
// Initial object is identical to the XML object g_guests_xml
function createSearchJazzGuestXmlObject()
{
    debugGuestbookAdmin("createSearchJazzGuestXmlObject Enter");

    var n_level_xml = 2;

    var update_xml = false;

    g_guests_search_xml = new JazzGuestsXml(callbackAllXmlObjectsCreatedForSearch, n_level_xml, update_xml);

} // createSearchJazzGuestXmlObject

// Callback function executed after the search XML object is created.
function callbackAllXmlObjectsCreatedForSearch()
{
    debugGuestbookAdmin("callbackAllXmlObjectsCreatedForSearch Enter");

    createAndSetGridListControl(); 

    initJazzGuestSearch();

} // callbackAllXmlObjectsCreatedForSearch

// Execute actions for the selected record in the guestbook admin interface
// i_record_index: Index of the selected record in the guestbook grid
// 
// 1. Get the registration number for the selected record in the guestbook grid
//    The array g_jazz_guests_grid_rec_number_array contains the registration numbers for the guestbook grid records
// 2. Get the XML record number for the registration number
//    Call of JazzGuestsXml.getRecordNumberForRegistrationNumber
// 3. Set the selected record number for editing g_active_guestbook_xml_record_number
//    Call of editRecordSetSelectedNumber
// 4. Set the guestbook data from the XML record
//    Call of setGuestBookDataFromXml
// 5. Display the edit record button with the guest header as caption
//    Call of displaySetEditRecordButton
function executeForSelectedRecord(i_record_index)
{
    var register_guest_number = g_jazz_guests_grid_rec_number_array[i_record_index];

    var guest_record_number = g_guests_xml.getRecordNumberForRegistrationNumber(register_guest_number);

    editRecordSetSelectedNumber(guest_record_number);

    setGuestBookDataFromXml(g_active_guestbook_xml_record_number);

    displaySetEditRecordButton(guest_record_number);

} // executeForSelectedRecord

// Displays the (forward) edit record button and sets the title as caption
function displaySetEditRecordButton(i_guest_record_number)
{
    displayElementEditRecordButton();

    var guest_header = g_guests_xml.getGuestHeader(i_guest_record_number);

    var n_char_max = 30;

    if (guest_header.length > n_char_max)
    {
        guest_header = guest_header.substring(0, n_char_max) + '...';
    }
    
    g_edit_record_button.setCaption(GuestStr.captionButtonEditRecord() + '"' + guest_header + '"');

} // displaySetEditRecordButton

// Set the guestbook data from the XML record for the given record number
// i_record_number: XML record number for the guestbook entry
function setGuestBookDataFromXml(i_record_number)
{
    var guest_year = g_guests_xml.getGuestYear(i_record_number);

    var guest_month = g_guests_xml.getGuestMonth(i_record_number);

    var guest_day = g_guests_xml.getGuestDay(i_record_number);

    var guest_band = g_guests_xml.getGuestBand(i_record_number);

    var guest_musicians = g_guests_xml.getGuestMusicians(i_record_number);

    var guest_header = g_guests_xml.getGuestHeader(i_record_number);

    var guest_text = g_guests_xml.getGuestText(i_record_number);

    var guest_names = g_guests_xml.getGuestNames(i_record_number);

    var guest_remark = g_guests_xml.getGuestRemark(i_record_number);

    var guest_file_name = g_guests_xml.getGuestFileName(i_record_number);

    var guest_file_type = g_guests_xml.getGuestFileType(i_record_number);

    var guest_avatar = g_guests_xml.getGuestAvatar(i_record_number);

    var guest_email = g_guests_xml.getGuestEmail(i_record_number);

    var guest_telephone = g_guests_xml.getGuestTelephone(i_record_number);

    var guest_status = g_guests_xml.getGuestStatus(i_record_number);

    var guest_publish = g_guests_xml.getGuestPublish(i_record_number);

    var guest_record_number = g_guests_xml.getGuestRegNumber(i_record_number); // String

    debugGuestbookAdmin('setGuestBookDataFromXml guest_year: ' + guest_year);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_month: ' + guest_month);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_day: ' + guest_day);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_band: ' + guest_band);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_musicians: ' + guest_musicians);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_header: ' + guest_header);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_text: ' + guest_text);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_names: ' + guest_names);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_remark: ' + guest_remark);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_file_name: ' + guest_file_name);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_file_type: ' + guest_file_type);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_avatar: ' + guest_avatar);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_email: ' + guest_email);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_telephone: ' + guest_telephone);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_status: ' + guest_status);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_publish: ' + guest_publish);
    debugGuestbookAdmin('setGuestBookDataFromXml guest_record_number: ' + guest_record_number);

    g_guestbook_data.setImageNames(guest_names);

    g_guestbook_data.setImageEmail(guest_email);

    g_guestbook_data.setImageTitle(guest_header);

    g_guestbook_data.setImageText(guest_text);

     g_guestbook_data.setImageRemark(guest_remark);

     g_guestbook_data.setBand(guest_band);

     g_guestbook_data.setMusicians(guest_musicians);

     g_guestbook_data.setYear(guest_year);

     g_guestbook_data.setMonth(guest_month);

     g_guestbook_data.setDay(guest_day);

     g_guestbook_data.setImageFile(guest_file_name);

     g_guestbook_data.setFileName(guest_file_name);

     g_guestbook_data.setRegNumber(guest_record_number);

     g_guestbook_data.setPublish(guest_publish); // Admin

     debugGuestbookAdmin(g_guestbook_data);

} // setGuestBookDataFromXml

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Main Functions //////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start GridList Functions ////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// Event handler for input in the search record text box
// The GridList displaying the found records gets the data from the search XML 
// object g_guests_search_xml.
// 1. Get the search string from the text box. Call of JazzTextBox.getValue
// 2. If the search string has at least 2 characters 
//        - Update the search XML object.  Call of updateSearchXmlObject.
//          If no records are found, remove GridList and return.
//    If the search string is empty or has less than 2 characters 
//        - Initialize the search XML object. Call of initSearchXmlObject.
//          All the guest records from the XML object g_guests_xml will be
//          copied to the search XML object g_guests_search_xml.
// 3. Create and set the GridList control to display the guest records. 
//    Call of createAndSetGridListControl that takes data from g_guests_search_xml.
function onInputTextBoxSearchRecord()
{
    editRecordSetSelectedToFalse();

    hideElementEditRecordButton();
    
    var search_str = g_search_string_text_box.getValue();

    debugGuestbookAdmin("onInputTextBoxSearchRecord search_string: " + search_str);

    if (search_str.length >= 2)
    {
        var number_records = updateSearchXmlObject(search_str);

        if (number_records == 0)
        { 
            debugGuestbookAdmin("onInputTextBoxSearchRecord No guest records found for the search string.");
            
            getElementDivJazzGuestsGridListContainer().innerHTML = "";

            return;
        }
    }
    else
    {
         initSearchXmlObject();
    }
    
    createAndSetGridListControl();

    debugGuestbookAdmin("onInputTextBoxSearchRecord Exit");

} // onInputTextBoxSearchRecord

// Create and set the grid list control for displaying guest records
// 1. Get the array of guest records to be displayed
//    Call getDisplayJazzGuestRecordArray that gets data from g_guests_search_xml.
// 2. Create and set the GridList control using the retrieved array of guest records.
//    Call defineJazzGuestsGridListControl
function createAndSetGridListControl()
{
    debugGuestbookAdmin("createAndSetGridListControl Enter");

    var b_desktop = false;

    var display_guest_array = getDisplayJazzGuestRecordArray();

    defineJazzGuestsGridListControl(display_guest_array, b_desktop);

    debugGuestbookAdmin("createAndSetGridListControl Exit");

} // createAndSetGridListControl

// Please note the below GridList functions are copied from application WwwHomepage

// Get the array of JazzGuest records to be displayed.
// 1. Get the array of JazzGuest records from the search XML object g_guests_search_xml.
//    Call of JazzGusetsXml.getJazzGuestArray for g_guests_search_xml.
// 2. Remove records that not are allowed to be displayed.
//    Call filterDisplayJazzGuestRecordArray 
// 3. Order the remaining records by date.
//    Call orderDisplayJazzGuestRecordArray
// 4. Return the final array g_display_guest_records of guest records to be displayed.
function getDisplayJazzGuestRecordArray()
{
    var jazz_guest_array = g_guests_search_xml.getJazzGuestArray();

    debugGuestbookAdmin('getDisplayJazzGuestRecordArray List of records from g_guests_search_xml is retrieved');

    g_display_guest_records = filterDisplayJazzGuestRecordArray(jazz_guest_array);

    g_display_guest_records = orderDisplayJazzGuestRecordArray(g_display_guest_records);

    debugGuestbookAdmin('getDisplayJazzGuestRecordArray g_display_guest_records is set');

    return g_display_guest_records;

} // getDisplayJazzGuestRecordArray

// Returns an array filtered by displayJazzGuestRecord
function filterDisplayJazzGuestRecordArray(i_jazz_guest_array)
{
    var ret_array = [];

    var index_out = 0;

    for (var index_rec=0; index_rec < i_jazz_guest_array.length; index_rec++)
    {
        var current_rec = i_jazz_guest_array[index_rec];

        if (displayJazzGuestRecord(current_rec))
        {
            ret_array[index_out] = current_rec;

            index_out = index_out + 1;
        }
    }

    debugGuestbookAdmin("filterDisplayJazzGuestRecordArray Returns list of JazzGuest records that will be displayed");

    return ret_array;

} // filterDisplayJazzGuestRecordArray

// Returns an array ordered after date
function orderDisplayJazzGuestRecordArray(i_jazz_guest_array)
{
    var ret_array = [];

    if (null == i_jazz_guest_array || 0 == i_jazz_guest_array.length)
    {
        alert("orderDisplayJazzGuestRecordArray i_jazz_guest_array undefined");

        return ret_array;
    }

    var n_records = i_jazz_guest_array.length;

    var sort_date_array = [];

    for (var index_rec=0; index_rec < n_records; index_rec++)
    {
        var current_rec = i_jazz_guest_array[index_rec];

        var sort_date = new SortDate(current_rec.getYear(), current_rec.getMonth(), current_rec.getDay());

        sort_date_array[index_rec] = sort_date;

    }

    var sorted_index_array = UtilDate.sortDateArray(sort_date_array);

    if (null == sorted_index_array || 0 == sorted_index_array.length)
    {
        alert("orderDisplayJazzGuestRecordArray UtilDate.sortDateArray failed");

        return ret_array;
    }

    for (var index_out = 0; index_out < sorted_index_array.length; index_out++)
    {
        var sorted_index = sorted_index_array[index_out];

        ret_array[index_out] = i_jazz_guest_array[sorted_index];
    }

    debugGuestbookAdmin("orderDisplayJazzGuestRecordArray Returns date ordered list of JazzGuest records");
    
    return ret_array;

} // orderDisplayJazzGuestRecordArray

// Set the grid list arrays
function setGridListArrays(i_display_guest_array)
{
    var rec_number_array = [];

    var text_field_one_array = [];

    var text_field_two_array = [];

    //var text_field_three_array = [];

    //var text_field_four_array = [];

    //var icon_name_array = [];

    for (var index_rec=0; index_rec < i_display_guest_array.length; index_rec++)
    {
        var current_rec = i_display_guest_array[index_rec];

        var guest_year = current_rec.getYear();
        var guest_month = current_rec.getMonth();
        var guest_day = current_rec.getDay();
        var guest_date = UtilDate.getSwissDateString(guest_year, guest_month, guest_day);

        var guest_header = current_rec.getHeader();

        var guest_names = current_rec.getNames();

        var guest_text = current_rec.getText();

        var text_one_str = guest_header + '<br>' + guest_date;
        var text_two_str = guest_names;
        //var text_three_str = guest_text;

        rec_number_array[index_rec] = current_rec.getRegNumber();

        text_field_one_array[index_rec] = text_one_str;

        text_field_two_array[index_rec] = text_two_str;

        //text_field_three_array[index_rec] = text_three_str;

    } // index_rec

    g_jazz_guests_grid_rec_number_array = rec_number_array;

    g_jazz_guests_grid_list_obj.setRecordNumberArray(rec_number_array);
    g_jazz_guests_grid_list_obj.setRecordTextFieldOneArray(text_field_one_array);
    g_jazz_guests_grid_list_obj.setRecordTextFieldTwoArray(text_field_two_array);

} // setGridListArrays

// Returns true if the guest image can be displayed 
function displayJazzGuestRecord(i_jazz_guest_rec)
{
    var b_publish_image = i_jazz_guest_rec.getPublishBool();

    if (!b_publish_image)
    {
        return false;
    }

    /* START Homepage only
    
    var b_member_logged_in = getStorageValueMemberLoggedIn();

    var b_user_uploaded_to_homepage = i_jazz_guest_rec.isGuestStatusUploadedByGuestToHomepage();

    var b_admin_test_added_or_checked = i_jazz_guest_rec.isGuestStatusTestAddedOrCheckedByAdmin();

    if (!b_member_logged_in)
    {
        if (b_user_uploaded_to_homepage || b_admin_test_added_or_checked)
        {
            return false;
        }       
    }
       END Homepage only */

    return true;

} // displayJazzGuestRecord

// Returns style + equal
function getStyleEqual()
{
    return ' style= ';

} // getStyleEqual

// Returns start div + id + equal
function getDivIdEqual()
{
    return '<div id= ';

} // getDivIdEqual

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End GridList Functions //////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Event Code ////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// TODO Some of these event functions should be moved to GuestbookCommon.js

// Event default image is uploaded
// i_b_hide: true or false
// There is (or was) a default image in the class JazzUploadImageInput. The object
// will call this function when an image has been uploaded. If it is the 
// default image that was loaded this function will do nothing.
// After an image is uploaded, the forward and back buttons will be displayed
// (both are hidden when an image is being loaded
// Parameter g_one_image_is_uploaded should also be deleted
function eventImageIsUploaded(i_b_hide)
{
    // debugGuestbookAdmin("eventImageIsUploaded called with i_b_hide =", i_b_hide);
    if (i_b_hide)
    {
        hideElementDivAdminButtonForwardTwo();

        debugGuestbookAdmin("eventImageIsUploaded Forward button hidden");
    }
    else
    {
        setTimeout(displayForwardAndBackButtons, 3000); // Three seconds
    }

} // eventImageIsUploaded

// Display the forward and back buttons after a delay
// TODO An event function should be implemented when the new image has been displayed
function displayForwardAndBackButtons()
{
    displayElementDivAdminButtonForwardTwo();

    displayElementDivAdminButtonBackTwo();

    debugGuestbookAdmin("displayForwardAndBackButtons Forward and Back buttons displayed");

} // displayForwardAndBackButtons

// Event user selected an image
// Hide the forward and back buttons when the new image is being uploaded
function eventUserselectedImage()
{
    hideElementDivAdminButtonForwardTwo();

    hideElementDivAdminButtonBackTwo();

    debugGuestbookAdmin("eventUserselectedImage Forward and Back buttons hidden");

} // eventUserselectedImage

function initAllInputCodes()
{
    g_guestbook_data.initAllInputCodes();

    g_guestbook_data.setRandomCode();

    g_code_one_text_box.setValue("");

    g_code_two_text_box.setValue("");

    g_code_three_text_box.setValue("");

    g_code_four_text_box.setValue("");

    g_code_five_text_box.setValue("");

} // initAllInputCodes

// Set focus on textbox forthe input of the code
function inputCheckSetCodeFocus(i_code_number)
{
    var current_text_box = null;

    var next_text_box = null;

    if (1 == i_code_number)
    {
        current_text_box = g_code_one_text_box;

        next_text_box = g_code_two_text_box;
    }
    else if (2 == i_code_number)
    {
        current_text_box = g_code_two_text_box;

        next_text_box = g_code_three_text_box;
    }
    else if (3 == i_code_number)
    {
        current_text_box = g_code_three_text_box;

        next_text_box = g_code_four_text_box;
    }
    else if (4 == i_code_number)
    {
        current_text_box = g_code_four_text_box;

        next_text_box = g_code_five_text_box;
    }
    else if (5 == i_code_number)
    {
        current_text_box = g_code_five_text_box;

        next_text_box = null;
    }
    else
    {
        alert("inputCheckSetCode Programming error");

        return;
    }

    var code_current = current_text_box.getValue();

    if (code_current.length == 0)
    {
        setCurrentMemberValue(i_code_number, code_current);

        return;
    }

    if (!GuestbookData.validCodeNumber(code_current))
    {
        current_text_box.setValue("");

        setCurrentMemberValue(i_code_number, "");

        alert("Code musst 0, 1, 2, 3, .... oder 9 sein")

        return;
    }

    setCurrentMemberValue(i_code_number, code_current);

    current_text_box.loseFocus();

    if (null != next_text_box)
    {
        next_text_box.setFocus();
    }


} // inputCheckSetCodeFocus

function setCurrentMemberValue(i_code_number, i_value)
{

    if (1 == i_code_number)
    {
        g_guestbook_data.m_input_one = i_value;
    }
    else if (2 == i_code_number)
    {
        g_guestbook_data.m_input_two = i_value;
    }
    else if (3 == i_code_number)
    {
        g_guestbook_data.m_input_three = i_value;
    }
    else if (4 == i_code_number)
    {
        g_guestbook_data.m_input_four = i_value;
    }
    else if (5 == i_code_number)
    {
        g_guestbook_data.m_input_five = i_value;
    }
    else
    {
        alert("setCurrentMemberValue Programming error");

        return;
    }

} // setCurrentMemberValue

// Actions when input code is equal to random code
// Do not request the user to klick the faorward button, just blink the button 
function inputCodeIsEqualToRandomCode()
{
    if (g_guestbook_data.inputCodeEqualToRandomCode())
    {
        displayElementDivButtonEditRecord();

        setBackgroundColorValidElementDivInputCode();

        displayElementDivSearchButton();

        var delay = 200; // Set the delay time in milliseconds

        setTimeout(openSearchPageAutomatically, delay)
    }
    else if (g_guestbook_data.allInputCodeAreSet() && !g_guestbook_data.inputCodeEqualToRandomCode())
    {
        // alert("Code ist falsch");
        setBackgroundColorInvalidElementDivInputCode();

        hideElementDivButtonEditRecord();

        hideElementDivSearchButton();
    }

} // inputCodeIsEqualToRandomCode

function openSearchPageAutomatically()
{
   onClickOpenSearchRecordButton();

} // openSearchPageAutomatically

// Input of code figure one
function onInputCodeOne()
{
    // alert("onInputCodeOne Input code= " + g_code_one_text_box.getValue());

    inputCheckSetCodeFocus(1);

    inputCodeIsEqualToRandomCode();

} // onInputCodeOne

// Input of code figure two
function onInputCodeTwo()
{
    // alert("onInputCodeTwo Input code= " + g_code_two_text_box.getValue());

    inputCheckSetCodeFocus(2);

    inputCodeIsEqualToRandomCode();

} // onInputCodeTwo

// Input of code figure three
function onInputCodeThree()
{
    // alert("onInputCodeThree Input code= " + g_code_three_text_box.getValue());

    inputCheckSetCodeFocus(3);

    inputCodeIsEqualToRandomCode();

} // onInputCodeThree

// Input of code figure four
function onInputCodeFour()
{
    // alert("onInputCodeFour Input code= " + g_code_four_text_box.getValue());

    inputCheckSetCodeFocus(4);

    inputCodeIsEqualToRandomCode();

} // onInputCodeFour

// Input of code figure five
function onInputCodeFive()
{
    // alert("onInputCodeFive Input code= " + g_code_five_text_box.getValue());

    inputCheckSetCodeFocus(5);

    inputCodeIsEqualToRandomCode();

} // onInputCodeFive

// User clicked one of the listed jazz guest images
function onClickGridListGuestRecord(i_record_index)
{
   
    executeForSelectedRecord(i_record_index);

    var guest_record_number = g_guestbook_data.getRegNumber();

    debugGuestbookAdmin("onClickGridListGuestRecord i_record_index= " + i_record_index.toString() + " guest_record_number= " + guest_record_number);


} // onClickGridListGuestRecord

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Event Code //////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start GUI Event Functions ///////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// User input of text in the title textbox
function onInputTextBoxAdminTitle()
{
    var titel_text = g_admin_title_text_box.getValue();

    titel_text = titel_text.trim();

    g_guestbook_data.setImageTitle(titel_text);

} // onInputTextBoxAdminTitle

function onInputTextTextArea()
{
    var image_text = g_text_textarea.getValue();

    g_guestbook_data.setImageText(image_text);

} // onInputTextTextArea

// Event function when the administrator changed the concert/publish date
function eventAdministratorSelectedDate()
{
    debugGuestbookAdmin('eventAdministratorSelectedDate Enter');

    setGuestBookDataDateFromControl();

} // eventAdministratorSelectedDate

function setGuestBookDataDateFromControl() 
{
    var date_str = g_date_text_box.getValue();

    debugGuestbookAdmin('setGuestBookDataDateFromControl Date selected = ' + date_str);

    var year_str = getYearFromIsoDateString(date_str);

    var month_str = getMonthFromIsoDateString(date_str);

    var day_str = getDayFromIsoDateString(date_str);

    g_guestbook_data.setYear(year_str);

    g_guestbook_data.setMonth(month_str);

    g_guestbook_data.setDay(day_str);

    var debug_txt = "setGuestBookDataDateFromControl Retrieved and set data:" 
        + ",\year_str: " + year_str 
        + ",\month_str: " + month_str
        + ",\day_str: " + day_str;

    // debugGuestbookAdmin(debug_txt);

    debugGuestbookAdmin("setGuestBookDataDateFromControl Date: " + g_guestbook_data.getDate());

} // setGuestBookDataDateFromControl

// Returns the year from an iso-date string
function getYearFromIsoDateString(i_iso_date_str)
{
    var ret_year = '';

    ret_year = i_iso_date_str.substring(0, 4);
    
    return ret_year;

} // getYearFromIsoDateString

// Returns the month from an iso-date string
function getMonthFromIsoDateString(i_iso_date_str)
{
    var ret_month = '';

    ret_month = i_iso_date_str.substring(5, 7);

    var first_char = ret_month.substring(0,1);

    if (first_char == '0')
    {
      ret_month = ret_month.substring(1);
    }

    return ret_month;

} // getMonthFromIsoDateString

// Returns the day from an iso-date string
function getDayFromIsoDateString(i_iso_date_str)
{
    var ret_day = '';

    ret_day = i_iso_date_str.substring(8);

    var first_char = ret_day.substring(0,1);

    if (first_char == '0')
    {
      ret_day = ret_day.substring(1);
    }

    return ret_day;

} // getDayFromIsoDateString

// User input of text musician names textbox
function onInputTextBoxMusicians()
{
    var musicians_txt = g_admin_musicians_text_box.getValue();

    g_guestbook_data.setMusicians(musicians_txt);

} // onInputTextBoxMusicians

// User input of text band textbox
function onInputTextBoxBand()
{
    var band_text = g_band_text_box.getValue();

    g_guestbook_data.setBand(band_text);

} // onInputTextBoxBand

// Administrator clicked the information icon. Guestbook manual opens in a new tab
function clickGuestbookInfo()
{
    var file_name = 'https://jazzliveaarau.ch/Tasks/Documents/A0207.pdf';

    window.open(file_name, '_blank');

} // clickGuestbookInfo

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End GUI Event Functions /////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Event Search Functions ////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// User clicked the open search record button
function onClickOpenSearchRecordButton()
{
    hideElementDivAdminLogin();

    displayElementDivSearchRecordContainer();

    getElementSearchTextBox().focus();

    g_admin_window.toContact();

} // onClickOpenSearchRecordButton

// User clicked the end sessionbutton
function onClickEndSessionButton()
{
    debugGuestbookAdmin('onClickEndSessionButton User clicked the end session button');
  
    if (null != window.opener)
    {
        // Code proposed by AI
        window.opener.location.reload();

        try
        {
            if (window.opener && !window.opener.closed)
            {
                window.opener.location.reload();
            }
        }
        catch (error)
        {
            console.error('Could not reload the opening application:', error);
        }

         window.close();

    } // Opened by the homepage application
    else
    {
        alert(GuestStr.msgCheckOnHomepage());

        hideElementDivSearchRecordContainer();

        displayElementDivAdminLogin();

        hideElementDivInputCode();

        hideElementDivSearchButton();

        g_admin_window.backward();

    } // Not opened by the homepage application

} // onClickEndSessionButton

// User selected selected an admin name from the dropdown
function eventSelectAdminNameDropdown()
{
    var selected_contact_case_number = g_admin_name_drop_down.getSelectOptionNumber();

    var index_case = parseInt(selected_contact_case_number) - 1;

    if (index_case == 0)
    {
        debugGuestbookAdmin('eventSelectAdminNameDropdown Name not selected, setting email to empty');

        g_admin_email_text_box.setValue("");
        g_guestbook_admin_email = "";
        g_guestbook_admin_name = "";

    }
    else if (index_case >= 1)
    {
        // QQQQ var admin_name = GuestStr.getAdminNameDropdownArray()[index_case];
        // QQQQ var admin_email = GuestStr.getAdminEmailArray()[index_case];
        var admin_name = g_admin_name_array[index_case];
        var admin_email = g_admin_email_array[index_case];

        debugGuestbookAdmin('eventSelectAdminNameDropdown Admin name = ' + admin_name 
                    + ' email = ' + admin_email);

        g_admin_email_text_box.setValue(admin_email);
        g_guestbook_admin_email = admin_email;
        g_guestbook_admin_name = admin_name;
    } 

} // eventSelectAdminNameDropdown

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Event Search Functions //////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Process Event Functions ///////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// TODO Implement some of the functionality as functions for Upload and Admin in file GuestbookCommon.js
// User clicked the request admin login code button
function onClickRequestAdminCodeButton()
{
    initAllInputCodes();

    var admin_name = g_guestbook_admin_name;

    var admin_email = g_guestbook_admin_email;

    if (admin_name.length == 0 || admin_email.length == 0)
    {
        return;
    }

    sendLoginCodeEmailToAdministrator(admin_name, admin_email);

    displayElementDivInputCode();

    g_code_one_text_box.setFocus();

} // onClickRequestAdminCodeButton

// Administrator is on the page "Search record to edit" and clicks 
// the forward button for the editing of a record. The next page
// is the "Select image" page
// 1. Programming check. Call of getGuestbookAdminName
// 2. Hide page "Search record to edit". 
//    Call of hideElementDivSearchRecordContainer
// 3. Display page "Select image". 
//    Call of displayElementDivUploadContainerTwo
// 4. Display the forward button for page "Select image". 
//    Call of displayElementDivUploadButtonForwardTwo
// 5. Display the back button for page "Select image".
//    Call of displayElementDivUploadButtonBackTwo
// 6. Set the title for the next window when the user klicks a forward button
//    Call of AdminWindow.forward()
// 7. Update the controls for the selected record
//    Call of setControlsForSelectedRecord
function onClickEditSelectedRecordButton()
{
    debugGuestbookAdmin("onClickEditSelectedRecordButton User clicked edit selected record.");

    if (g_guestbook_admin_name.length == 0)
    {
        return;
    }

    if (!editRecordSelected())
    {
        alert(GuestStr.errorRecordForEditNotSelected());

        return;
    }

    hideElementDivSearchRecordContainer();

    displayElementDivUploadContainerTwo();

    displayElementDivAdminButtonForwardTwo();
    
    displayElementDivAdminButtonBackTwo();

    g_admin_window.forward();

    setControlsForSelectedRecord();

} // onClickEditSelectedRecordButton

// User clicked the back part two (upload of image) button, i.e.
// the user comes back to the page "Search Record"
function onClickBackTwoButton()
{
    displayElementDivSearchRecordContainer();

    getElementSearchTextBox().focus();

    hideElementDivUploadContainerTwo();

    g_admin_window.backward();

} // onClickBackTwoButton

// User clicked the forward part two (upload of image) button, i.e. the user 
// can in part three input the image title and other texts
function onClickForwardTwoButton()
{
    var image_file_url = g_upload_image_object.getImageFileFullName();

    if (image_file_url.length == 0)
    {
        alert(GuestStr.imageNotUploaded());

        return;
    }

    var b_edit_mode = getEditRecordMode();

    if (!b_edit_mode)
    {
        g_guestbook_data.setImageFile(image_file_url);
    }
    else if ( userUploadedAnImageInEditMode())
    {
        // Change name only if in edit mode and when the user has uploaded a new image

        g_guestbook_data.setImageFile(image_file_url);
    }

    hideElementDivUploadContainerTwo();

    displayElementDivAdminTexts();

    if (getEditRecordMode())
    {
        displayElementDivAdminButtonForwardThree();
    }

    g_admin_window.forward();

} // onClickForwardTwoButton

// Returns true if the user uploaded a new  in edit mode
// Please note that number of uploaded images excludes the default image
// 
function userUploadedAnImageInEditMode()
{
    var ret_uploaded = false;

    var b_edit_mode = getEditRecordMode();

    if (!b_edit_mode)
    {
        return ret_uploaded;
    }

    var n_loaded_images = g_upload_image_object.getNumberOfUploadedImages();

    if (n_loaded_images >= 2) 
    {
        ret_uploaded = true;
    }

    return ret_uploaded;

} // userUploadedAnImageInEditMode

// User clicked the back part three (texts input) button
function onClickBackThreeButton()
{
    // alert("onClickBackThreeButton");

    hideElementDivAdminTexts();

    displayElementDivUploadContainerTwo();

    g_admin_window.backward();

} // onClickBackThreeButton

// Administrator clicked the forward three part three (texts input) button. i.e.
// the user wants to save the data (finish editing the data)
// 1. Get (to GuestbookData) and check the edited guestbook data for validity
//  Call of getCheckEditedGuestbookDataPartThree
// 2. Hide the forward three button to prevent double-click
//    Call of hideElementDivAdminButtonForwardThree
// 3. Save the edited record to XML file JazzGuests.xml
//    Call of SaveAdminEditedRecord.start
// 4. Change GUI: Hide save button, hide Texts page, display page Search record
//    and set page header to Seach record
//    Call of hideElementDivAdminButtonForwardThree, hideElementDivAdminTexts, 
//    displayElementDivSearchRecordContainer and AdminWindow.forward
function onClickEditedRecordSaveButton()
{
    debugGuestbookAdmin('onClickEditedRecordSaveButton Administrator clicked save record');

    debugGuestbookAdmin("onClickEditedRecordSaveButton(1) Date: " + g_guestbook_data.getDate());

    if(!getCheckEditedGuestbookDataPartThree())
    {
        return;
    }

    var b_edited_record_mode = getEditRecordMode();

    if (!b_edited_record_mode) // TODO Remove this check once the application is guaranteed to always be in edit mode
    {
         alert("onClickEditedRecordSaveButton: Error This application is always in edit mode");

        return;
    }

    SaveAdminEditedRecord.start();

    hideElementDivAdminButtonForwardThree();

    hideElementDivAdminTexts();

    displayElementDivSearchRecordContainer();

    g_edit_record_button.setCaption(GuestStr.captionButtonEditRecordPrompt()); // Actually not used any longer

    hideElementEditRecordButton();

    g_search_string_text_box.setValue("");

    getElementSearchTextBox().focus();

    initSearchXmlObject();

    g_admin_window.forward();

} // onClickEditedRecordSaveButton

// Callback function for claaa SaveAdminEditedRecord: Edited record has been saved on the server
// 1. Update the GridList control. The record in the XML file JazzGuests.xml may no longer be published
//    Call of createAndSetGridListControl
// 2. Reset the edit record selection and initialize guestbook data
//    Call of editRecordSetSelectedToFalse and GuestbookData.init and g_upload_image_object.init
// 3. Reset the upload state. Set member variable m_n_uploaded_images to zero
//    ( variable m_n_uploaded_images is used to determine if the user has uploaded a new image)
//    Call of g_upload_image_object.init
// 4. Popup message to the used that the changed record has been saved
//    Call of GuestStr.guestbookAdminEditedRecordIsSaved and alert
function callbackSaveAdminEditedRecordFinish()
{
	createAndSetGridListControl(); 
	 
	editRecordSetSelectedToFalse();

	g_guestbook_data.init();

	g_upload_image_object.init(); // Sets the m_n_uploaded_images property to zero, resetting the upload state

	alert(GuestStr.guestbookAdminEditedRecordIsSaved(g_guestbook_data.getImageTitle())); 
		
 } // callbackSaveAdminEditedRecordFinish

// User clicked the delete record button
function onClickDeleteRecordButton()
{
    debugGuestbookAdmin("onClickDeleteRecordButton User clickt delete. Publish flag is set to FALSE");

    g_guestbook_data.setPublish("FALSE");

    onClickEditedRecordSaveButton();

} // onClickDeleteRecordButton

// Set controls for edit of the last uploaded record
// 1. Close the contact page (with the open button)
//    Call of hideElementDivContactContainer
// 2. Set the title for this window
//    Call of AdminWindows.toUploadImage
// 3. Get the URL for the image that will be uploaded after edit
//    Please note that the registered image will be displayed here
//    (and not the uploaded image as when the user adds a record)
//    Call of GuestbookData.getFileName and  GuestbookServer.getHomepageUrl
// 5. Display the image on page 2
//    Call of JazzUploadImage.changeDefaultImageFile
// 6. Set guest names on page 1.
//    The user is allowed to input any for edit of a record. Only
//    email, texte, etc. must be identical to data in GuestStorage
//    For the editing the names shall be equal to the original
//    Please note that the user is allowed to change them by editing
//    Call of UploadImageData.getNames and JazzTextBox.setValue
// 7. Set the image header (title) text page 3
//    Call of  UploadImageData.getImageTitle and JazzTextBox.setValue
// 8. Set the image text page 3
//    Call of  UploadImageData.getImageText and JazzTextBox.setValue
// 9. Set the concert dropdown if possible
//    Call of setControlEditConcertDropdown
// 10. Display the page for uploading the picture 
//     This will be the starting page for editing the record. The user can
//     can go back to the first page and change the names (but not the email).
//     Call of displayElementDivUploadContainerTwo
function setControlsForSelectedRecord()
{
    debugGuestbookAdmin('setControlsForSelectedRecord Set controls for edit of record');

    hideElementDivSearchRecordContainer();

    g_admin_window.toUploadImage();
    
    var abs_reg_image_url = g_guestbook_data.getAbsoluteFileName();

    g_upload_image_object.changeDefaultImageFile(abs_reg_image_url);

    var guest_names = g_guestbook_data.getImageNames();

    g_record_name_text_box.setValue(guest_names);

    var guest_email = g_guestbook_data.getImageEmail();

    g_record_email_text_box.setValue(guest_email);

    var year_str = g_guestbook_data.getYear();
    var month_str = g_guestbook_data.getMonth();
    var day_str = g_guestbook_data.getDay();

    var date_iso_str = UtilDate.getIsoDateString(year_str, month_str, day_str);

    g_date_text_box.setValue(date_iso_str);


    var header_txt = g_guestbook_data.getImageTitle();

    g_admin_title_text_box.setValue(header_txt);

    var text_area = g_guestbook_data.getImageText();

    g_text_textarea.setValue(text_area);

    var remark_txt = g_guestbook_data.getImageRemark();

    g_admin_remark_text_box.setValue(remark_txt);

    var musicians_txt = g_guestbook_data.getMusicians();

    g_admin_musicians_text_box.setValue(musicians_txt);

    var band_text = g_guestbook_data.getBand();

    g_band_text_box.setValue(band_text);

    displayElementDivUploadContainerTwo();

} // setControlsForSelectedRecord

/* QQQQQQQ
// Sets the concert dopd
function setControlEditConcertDropdown()
{
    if (null == g_admin_concert_drop_down)
    {
        alert("setControlEditConcertDropdown g_admin_concert_drop_down is null");

        return;
    }

    if (null == g_admin_concert_drop_down.m_drop_down_name_array)
    {
        alert("Warnung setControlEditConcertDropdown m_drop_down_name_array is null");

        return;    
    }

    var n_names = g_admin_concert_drop_down.m_drop_down_name_array.length;

    if (n_names == 0)
    {
        return;
    }

    var band_name = g_guestbook_data.getBand();

    var index_found = -1;

    for (var index_name = 0; index_name < n_names; index_name++)
    {
        var current_name = g_admin_concert_drop_down.m_drop_down_name_array[index_name];

        if (current_name == band_name)
        {
            index_found = index_name;

            break;
        }

    }

    if (index_found < 0)
    {
        return;
    }

    var n_option_numbers = g_admin_concert_drop_down.m_drop_down_number_array.length;

    if (index_found >=  n_option_numbers)
    {
        return;
    }

    var select_option_number = g_admin_concert_drop_down.m_drop_down_number_array[index_found];

    g_admin_concert_drop_down.setSelectOptionNumber(select_option_number);

} // setControlEditConcertDropdown
QQQQQ */

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Process Event Functions /////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Execution Functions ///////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// Save after editing a record
class SaveAdminEditedRecord
{
    // Start function saving data after editing a record
    // 1. Debug output defining input data and actions
    //    Call of SaveAdminEditedRecord.debugStart
    // 2. Lock the XML file. Set callback to function reloadJazzGuestsObject
    //    Call of UtilLock functionns setUserEmail, setLockedCallbackFunctionName and lock
    static start()
    {
        debugGuestbookAdmin("SaveAdminEditedRecord.start Enter");

        SaveAdminEditedRecord.debugStart();

        var user_email = g_guestbook_admin_email;

        g_util_lock_object.setUserEmail(user_email); // Only used for debugging purposes

        g_util_lock_object.setLockedCallbackFunctionName(SaveAdminEditedRecord.copyNewImageFile);

        g_util_lock_object.lock();

    } // start

    // Copy image file from directory JazzGuests/Uploaded to JazzGuests if user changed the image
    // 1. Call SaveAdminEditedRecord.reloadJazzGuestsObject if no new picture was selected
    //    Call of userUploadedAnImageInEditMode
    // 2. Get file names and copy (overwrite) registered image file.
    //    Callback function SaveAdminEditedRecord.reloadJazzGuestsObject. Call of GuestbookData.getImageFile, 
    //    GuestbookData.getFileName and UtilServer.copyFileCallback
    static copyNewImageFile()
    {
        debugGuestbookAdmin("SaveAdminEditedRecord.copyNewImageFile Enter");

        var b_user_uploaded_new_image = userUploadedAnImageInEditMode();

        if (b_user_uploaded_new_image)
        {
            var new_image_file_name = g_guestbook_data.getImageFile();

            var abs_reg_image_file_name = g_guestbook_data.getAbsoluteFileName();
    
            UtilServer.copyFileCallback(new_image_file_name, abs_reg_image_file_name, SaveAdminEditedRecord.reloadJazzGuestsObject);
        }
        else
        {
            debugGuestbookAdmin("SaveAdminEditedRecord.copyNewImageFile User did not upload a new image . Call reloadJazzGuestsObject direct");

            SaveAdminEditedRecord.reloadJazzGuestsObject();
        }

    } // copyNewImageFile

    // Reloads the JazzGuests.xml object with callback function SaveAdminEditedRecord.backupJazzGuests
    // Call of reloadJazzGuestXmlObject
    static reloadJazzGuestsObject()
    {
        debugGuestbookAdmin("SaveAdminEditedRecord.reloadJazzGuestsObject Enter");

        reloadJazzGuestXmlObject(SaveAdminEditedRecord.backupJazzGuests);

    } // reloadJazzGuestsObject

   // Make a backup of JazzGuests.xml with callback function SaveAdminEditedRecord.changeXmlRecordAndSaveFile
   // Call of UtilServer.copyFileCallback
   static backupJazzGuests()
   {
       debugGuestbookAdmin("SaveAdminEditedRecord.backupJazzGuests Enter");

       UtilServer.copyFileCallback(GuestbookServer.absoluteUrlJazzGuests(), 
                                   GuestbookServer.absoluteUrlJazzGuestsBackup(), 
                                   SaveAdminEditedRecord.changeXmlRecordAndSaveFile);
   } // backupJazzGuests

    // Changes the record in the JazzGuests XML object and save JazzGuests.xml
    // 1. Get the registratin number 
    //    Call of GuestbookData.getRegNumber (object g_guestbook_data)
    // 2. Get the record number for this registration number
    //    Call of JazzGuestsXml.getRecordNumberForRegistrationNumber (object g_guests_xml)
    // 3. Change the record with data from the GuestbookData object g_guestbook_data
    //    Call of GuestbookData function: getYear, getMonth, getDay, getBand, getMusicians, 
    //    getImageTitle, getImageText and getImageNames
    //    Call of JazzGuestsXml functions: setGuestYear, setGuestMonth, setGuestDay,
    //    setGuestBand, setGuestMusicians, setGuestHeader, setGuestText and setGuestNames 
    // 4. Save the XML file with callback function SaveAdminEditedRecord.unlockFiles
    //    Call of UtilServer.saveFileCallback
    static changeXmlRecordAndSaveFile()
    {
        debugGuestbookAdmin("SaveAdminEditedRecord.changeXmlRecordAndSaveFile Enter");

        var registration_number = g_guestbook_data.getRegNumber();

        var record_number = g_guests_xml.getRecordNumberForRegistrationNumber(registration_number);

        if (record_number < 0)
        {
            alert("SaveAdminEditedRecord.changeXmlRecordAndSaveFile getRecordNumberForRegistrationNumber failed for registration_number= " + registration_number);

            return;
        }

        g_guests_xml.setGuestYear(record_number, g_guestbook_data.getYear());

        g_guests_xml.setGuestMonth(record_number, g_guestbook_data.getMonth());

        g_guests_xml.setGuestDay(record_number, g_guestbook_data.getDay());

        g_guests_xml.setGuestBand(record_number, g_guestbook_data.getBandEscaped());

        g_guests_xml.setGuestMusicians(record_number, g_guestbook_data.getMusiciansEscaped());

        g_guests_xml.setGuestHeader(record_number, g_guestbook_data.getImageTitleEscaped());

        g_guests_xml.setGuestText(record_number, g_guestbook_data.getImageTextEscaped());

        g_guests_xml.setGuestNames(record_number, g_guestbook_data.getImageNamesEscaped());

        g_guests_xml.setGuestRemark(record_number, g_guestbook_data.getImageRemarkEscaped()); // Admin

        g_guests_xml.setGuestPublish(record_number, g_guestbook_data.getPublish()); // Admin

        // Registered file name not changed g_guests_xml.setGuestFileName(record_number, g_guestbook_data.getFileName());

        // Uploaded file name is in JazzGuestUploaded.xml. This name is only used for copying the image file if the
        // user has uploaded a new image. Pleas note that the upload image name not is used for the editing or
        // deleteion of the last uploaded record. The user may make multiple editio0ns

        // g_guests_xml.setGuestFileType(record_number, Not used ...

        // g_guests_xml.setGuestAvatar(record_number, Not yet used ...

        g_guests_xml.setGuestEmail(record_number, g_guestbook_data.getImageEmail()); // Admin

        // g_guests_xml.setGuestTelephone(record_number, Not yet used ...


        UtilServer.saveFileCallback(GuestbookServer.absoluteUrlJazzGuests(), 
        GuestbookServer.getPrettyPrintContent(g_guests_xml), 
        SaveAdminEditedRecord.unlockFiles);

    } // changeXmlRecordAndSaveFile

   // Unlock the file JazzGuests.xml 
    // (making it possible for other users and Guestbook functions to add, delete and
    //  change Guestbook data on the server)
    // 1. Set unlock callback function to SaveAdminEditedRecord.sendNotificationEmail
    // 2. Unlock. Call UtilLock.unlock
    static unlockFiles()
    {
        debugGuestbookAdmin("SaveAdminEditedRecord.unlockFiles Enter");

        g_util_lock_object.setUnlockedCallbackFunctionName(SaveAdminEditedRecord.sendNotificationEmail);

        g_util_lock_object.unlock();

    } // unlockFiles

    // Send a notificatin email to the administrator
    // Call of sendNoticationEmailToAdministrator. Callback function SaveAdminEditedRecord.finish
    static sendNotificationEmail()
    {
        debugGuestbookAdmin("SaveAdminEditedRecord.sendNotificationEmail Enter");

        var email_case = 'admin_edited'; // Admin

        sendNoticationEmailToAdministrator(email_case, g_guestbook_data, SaveAdminEditedRecord.finish);

    } // sendNotificationEmail

    // Finish funtion for the change of a record
    // 1. Set the storage date for the (new) last uploaded record
    //    Call of GuestStorage.setGuestbookData
    // 3. Popup message to the used that the changed record has benn saved
    //    Call of GuestStr.TODO and alert
    static finish()
    {
        debugGuestbookAdmin("SaveAdminEditedRecord.finish Enter");

        callbackSaveAdminEditedRecordFinish(); // Admin

    } // finish


    // Bebug output for the start situation
    static debugStart()
    {
        debugGuestbookAdmin('SaveAdminEditedRecord.debugStart ***************** Start **********************************');

        debugGuestbookAdmin('User has edited a record and klicked save (on page 3)');

        debugGuestbookAdmin('A backup of the XML file and the registered image is already made with class ChangeLastUploadedRecord');

        var image_file = g_guestbook_data.getImageFile();

        debugGuestbookAdmin('image_file=' + image_file);

        var reg_file = g_guestbook_data.getFileName();

        debugGuestbookAdmin('reg_file=' + reg_file);

        var registration_number = g_guestbook_data.getRegNumber();

        debugGuestbookAdmin('registration_number=' + registration_number);

        var record_number = g_guests_xml.getRecordNumberForRegistrationNumber(registration_number);

        debugGuestbookAdmin('record_number=' + record_number.toString());

        var b_user_uploaded_new_image = userUploadedAnImageInEditMode();

        debugGuestbookAdmin('The record to be save has registration number ' + registration_number);  

        debugGuestbookAdmin('The record number is ' + record_number.toString());   

        debugGuestbookAdmin('The name of the registered image in the directory JazzGuests is ');
        debugGuestbookAdmin(reg_file);

        debugGuestbookAdmin('The name of the uploaded file in the directory JazzGuests/Uploaded is ');
        debugGuestbookAdmin(image_file);

        debugGuestbookAdmin("Date: " + g_guestbook_data.getDate());

        if (!b_user_uploaded_new_image)
        {
            debugGuestbookAdmin('The user did not upload a new image:');
            debugGuestbookAdmin('The upload image name will not be changed in the XML file');
        }
        else
        {
            debugGuestbookAdmin('The user has uploaded a new image:');
            debugGuestbookAdmin('The upload image name will be changed in the XML file and');
            debugGuestbookAdmin('the uploaded file be copied to the JazzGuests directory.');
        }

        debugGuestbookAdmin('Data that shall be written to the XML file is in the GuestbookData object g_guestbook_data');

        debugGuestbookAdmin('SaveAdminEditedRecord.debugStart ***************** End ************************************');

        g_guestbook_data.debugOutput();
        
    } // debugStart

} // SaveAdminEditedRecord


///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Execution Functions /////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Get User Input ////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////


// Get the texts from the part three user input (Texts page). 
// Returns false if data not is OK
function getCheckEditedGuestbookDataPartThree()
{
    var image_title = g_admin_title_text_box.getValue();

    image_title = image_title.trim();

    if (image_title.length == 0)
    {
        alert(GuestStr.titleNotSet());

        return false;
    }

    g_guestbook_data.setImageTitle(image_title);

    var image_text = g_text_textarea.getValue();

    g_guestbook_data.setImageText(image_text);

    var guestbook_names = g_record_name_text_box.getValue();

    g_guestbook_data.setImageNames(guestbook_names);

    var guestbook_email = g_record_email_text_box.getValue();

    g_guestbook_data.setImageEmail(guestbook_email);

    setGuestBookDataDateFromControl();

    var image_renark = g_admin_remark_text_box.getValue();

    g_guestbook_data.setImageRemark(image_renark);

    var musicians_txt = g_admin_musicians_text_box.getValue();	
	
    g_guestbook_data.setMusicians(musicians_txt);	

    var band_text = g_band_text_box.getValue();	
	
    g_guestbook_data.setBand(band_text);
	
    var debug_txt = "getCheckEditedGuestbookDataPartThree Retrieved and set data:" 
        + "\nNames: " + guestbook_names 
        + ",\nTitle: " + image_title
        + ",\nEmail: " + guestbook_email 
        + ",\nRemark: " + image_renark
        + ",\nText: " + image_text
        + ",\nMusicians: " + musicians_txt
        + ",\nBand: " + band_text;

    // debugGuestbookAdmin(debug_txt);

    debugGuestbookAdmin("getCheckEditedGuestbookDataPartThree Date: " + g_guestbook_data.getDate());

    return true;

} // getCheckEditedGuestbookDataPartThree

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Get User Input //////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Set Functions /////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// Sets the arrays guestbook admin names and emails for the dropdown 
function setAdminNameEmailDropdownArrays()
{
	g_admin_name_array = [];
	
	g_admin_email_array = [];
	
	g_admin_name_array[0] = 'Bitte wählen &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;';
	
	g_admin_email_array[0] = 'Not used .....';
	
	var names_emails = g_application_xml.getActiveMemberNameEmailArray();
	
	for (var index_name_email= 0; index_name_email < names_emails.length; index_name_email++)
	{
		g_admin_name_array[index_name_email + 1] = names_emails[index_name_email].name;
		g_admin_email_array[index_name_email + 1] = names_emails[index_name_email].email;
	}

} // setAdminNameEmailDropdownArrays


///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Set Functions ///////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Email Functions ///////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// TODO Implemet in a separate file, e.g., GuestbookCode.js

// Sends an email with code to the user
function sendLoginCodeEmailToAdministrator(i_admin_name, i_admin_email)
{
    var random_code = g_guestbook_data.getRandomCode();

    var email_from = GuestStr.emailCodeFrom();

    var email_subject = GuestStr.emailCodeSubject() + random_code;

    var image_names = '<b>' + i_admin_name +  '</b>';

    var email_message = GuestStr.emailLoginCodeMessage(image_names) + random_code;

    var email_to = i_admin_email;
    
    // var email_bcc = GuestStr.emailCodeFrom();
    // Not necessary that we see that somebody has got a code
    var email_bcc = '';

    if (!UtilServer.execApplicationOnServer())
    {
        alert("sendLoginCodeEmailToAdministrator PHP cannot execute with Visual Studio Live Server. The code: " + random_code);

        return;
    }

    UtilEmail.sendSecureCallback(email_from, email_subject, email_message, email_to, email_bcc, g_email_secure, callbacksendLoginCodeEmailToAdministrator);

} // sendLoginCodeEmailToAdministrator

// Callback from 
function callbacksendLoginCodeEmailToAdministrator()
{
    debugGuestbookAdmin("callbacksendLoginCodeEmailToAdministrator Enter");

} // callbacksendLoginCodeEmailToAdministrator

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Email Functions /////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Search Record Functions ///////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// Instantiate class JazzGuestSearch and make settings for the search
// 1. Initialize the JazzGuestSearch object and configure search settings
// 2. Set the search XML object to the JazzGuests.xml object
function initJazzGuestSearch()
{
    debugGuestbookAdmin("initJazzGuestSearch Enter");

    g_jazz_guests_search_object = new JazzGuestSearch(g_guests_xml);

    g_jazz_guests_search_object.setIncludeNames(true);

    g_jazz_guests_search_object.setIncludeBand(true);

    g_jazz_guests_search_object.setIncludeNames(true);

    g_jazz_guests_search_object.setIncludeMusicians(true);

    g_jazz_guests_search_object.setIncludeHeader(true);

    g_jazz_guests_search_object.setIncludeText(true);

    g_jazz_guests_search_object.setIncludeRemark(true);

    g_jazz_guests_search_object.setIncludeYear(true);

    g_jazz_guests_search_object.setIncludeYear(true);

    g_jazz_guests_search_object.setIncludeMonth(true);

    g_jazz_guests_search_object.setIncludeDay(true);

    g_jazz_guests_search_object.setIncludeEmail(true);

    g_jazz_guests_search_object.setIncludeRegNumber(true);

} // initJazzGuestSearch

// Update the search XML object based on the search string
function updateSearchXmlObject(i_search_str)
{
    debugGuestbookAdmin("updateSearchXmlObject i_search_str= " + i_search_str);

    debugGuestbookAdmin("updateSearchXmlObject: Number of records in g_guests_search_xml " + g_guests_search_xml.getNumberOfGuestRecords());

    g_guests_search_xml.deleteAllGuestRecords();

    debugGuestbookAdmin("updateSearchXmlObject: Number of records in g_guests_search_xml " + g_guests_search_xml.getNumberOfGuestRecords());

    var guest_registration_numbers = g_jazz_guests_search_object.getAndConditionRecordNumberArray(i_search_str);

    if (guest_registration_numbers.length == 0)
    {
        debugGuestbookAdmin("updateSearchXmlObject: No guest records found for the search string.");
        
        return guest_registration_numbers.length;
    }

    var guest_record_array  = g_guests_xml.getJazzGuestArrayFromRegNumberList(guest_registration_numbers);

    debugGuestbookAdmin("updateSearchXmlObject: Number of guest records retrieved: " + guest_record_array.length);

    appendGuestsToSearchXml(guest_record_array);

    debugGuestbookAdmin("updateSearchXmlObject: Number of guest records appended to g_guests_search_xml: " 
        + guest_record_array.length);

} // updateSearchXmlObject

// Initializes the search XML object with all guest records
function initSearchXmlObject()
{
    g_guests_search_xml.deleteAllGuestRecords();

     var guest_record_all_array  = g_guests_xml.getJazzGuestArray();

    appendGuestsToSearchXml(guest_record_all_array);

} // initSearchXmlObject

// Appends an array of guest records to the search XML object
function appendGuestsToSearchXml(i_guest_record_array) 
{
    for (var index_rec = 0; index_rec < i_guest_record_array.length; index_rec++)
    {
        var guest_record = i_guest_record_array[index_rec];

        g_guests_search_xml.appendGuestNode();

        var n_records = g_guests_search_xml.getNumberOfGuestRecords();

        guest_record.setXmlJazzGuestRecord(g_guests_search_xml, n_records);
    }
} // appendGuestsToSearchXml

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Search Record Functions /////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Upload Window /////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// Sets the title for the active upload page
class AdminWindow
{
    constructor(el_div_window_title)
    {
        // Container <div> element for the window title
        this.m_el_div_window_title = el_div_window_title;

        // Active window index 
        this.m_active_window_index = 0;

        // Array with titles for the upload windows
        this.m_windows_title_array = GuestStr.getAdminWindowTitleArray();

        // Maximum index number for function forward
        this.m_n_forward_max = -12345;

        // Minimum index number for function backward
        this.m_n_forward_min = -12345;

        // Active index for window contact (change of record)
        this.m_contact_active_window_index = -12345;

        this.init();

    } // constructor

    // Initialization
    init()
    {
        if (null == this.m_el_div_window_title)
        {
            alert("AdminWindow.init m_el_div_window_title is null");

            return;
        }

        var n_windows = this.m_windows_title_array.length;

        this.m_n_forward_max = n_windows - 2; 

        this.m_n_forward_min = 1; 

        this.m_contact_active_window_index  = n_windows - 1; 

        this.setTitle();

    } // init

    // Sets the title defined by m_active_window_index
    setTitle()
    {
        var windows_title = this.m_windows_title_array[this.m_active_window_index];

        this.m_el_div_window_title.innerHTML = windows_title;

    } // setTitle

    // Sets the title for the next window when the user klicked a forward button
    // 1. Set the active number based on the current number and maximum
    // 2. Set the windows title. Call AdminWindow.title
    forward()
    {
        if (this.m_active_window_index == 4) // Page Search
        {
            this.m_active_window_index = 1; // Page Select image
        }
        else if (this.m_active_window_index == 2) // Texte eingeben
        {
            this.m_active_window_index = 4; // Page search
        }
        else if (this.m_active_window_index < this.m_n_forward_max)
        {
            this.m_active_window_index = this.m_active_window_index + 1;
        }
        else
        {
            alert("AdminWindow.forward m_active_window_index >= " +  this.m_n_forward_max.toString());

            return;
        }
        
        this.setTitle();

    } // forward

    // Sets the title for the previous window
    // 1. Decrease active number with one
    // 2. Set the windows title. Call AdminWindow.title
    backward()
    {
        if (this.m_active_window_index == 1)
        {
            this.m_active_window_index = 4;
        }
        else if (this.m_active_window_index >= 1)
        {
            this.m_active_window_index = this.m_active_window_index - 1;
        }
        else
        {
            alert("AdminWindow.backward m_active_window_index < " +  this.m_active_window_index.toString());

            return;
        }
        
        this.setTitle();

    } // backward

    // Sets the title for the page contact
    toContact()
    {

        this.m_active_window_index = this.m_contact_active_window_index;

        this.setTitle();

    } // toContact

    // Sets the title for the page upload window
    toUploadImage()
    {
        this.m_active_window_index = 1;

        this.setTitle();

    } // toUploadImage

    // Sets title for back from contact (page 1)
    cancelContact()
    {
        this.m_active_window_index = 0;

        this.setTitle();

    } // cancelContact
    
} // AdminWindow


///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Upload Window ///////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Debug Function ////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// Displays the input string in the debugger Console
function debugGuestbookAdmin(i_msg_str)
{
    console.log('GuestbookAdmin: ' + i_msg_str);

    UtilServer.appendDebugFile('GuestbookAdmin: ' + i_msg_str, 'GuestbookAdmin');

    if (g_debug_to_file != null)
    {
        g_debug_to_file.append(i_msg_str);
    }

} // debugGuestbookAdmin

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Debug Function //////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

