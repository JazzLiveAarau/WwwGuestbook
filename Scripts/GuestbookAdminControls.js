// File: GuestbookAdminControls.js
// Date: 2026-12-20
// Authors: Gunnar Lidén

// Content
// =======
//
// Functions creating the controls of the application guestbook admin
//
// All labels and tooltips are defined in this file

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Global Parameters /////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// Object DisplayImageText for the display of image text
var g_display_image_text = null;

// Admin email
var g_admin_email_text_box = null;

// The request code button
var g_request_login_code_button = null;

// Code figure one
var g_code_one_text_box = null;

// Code figure two
var g_code_two_text_box = null;

// Code figure three
var g_code_three_text_box = null;

// Code figure four
var g_code_four_text_box = null;

// Code figure five
var g_code_five_text_box = null;

// The send code button
var g_edit_record_button = null;

// The back two button
var g_admin_back_two_button = null;

// The forward two button
var g_upload_forward_two_button = null;

// The back three button
var g_admin_back_three_button = null;

// The forward three button (Send/Save)
var g_admin_forward_three_button = null;

// The text box for the concert/publish date picker
var g_date_text_box = null;

// The admin concert dropdown control
var g_admin_concert_drop_down = null;

// Textbox upload title
var g_admin_title_text_box = null;

// Textarea for text
var g_text_textarea = null;

// Textbox upload remark
var g_admin_remark_text_box = null;

// The search record button
var g_search_record_button = null;

// The delete record button
var g_delete_record_button = null;

// The end session button
var g_end_session_button = null;

// Textbox record name
var g_record_name_text_box = null;

// Textbox record email
var g_record_email_text_box = null;

// Textbox last uploaded record
var g_search_string_text_box = null;

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Global Parameters ///////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// Start Create Controls ///////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////

// Creates all the controls for the web page
function createAdminControls()
{
    createTextImageContainer();

    //QQQQ createTextBoxAdminNames();

    createTextBoxAdminEmail();

    createRequestLoginCodeButton();

    createTextBoxCodeOne();

    createTextBoxCodeTwo();

    createTextBoxCodeThree();

    createTextBoxCodeFour();

    createTextBoxCodeFive();

    createEditRecordButton();

    createBackTwoButton();

    createForwardTwoButton();

    createBackThreeButton();

    createForwardThreeButton();

    createConcertPublishDatePickerControl();

    //QQQQ createAdminConcertDropdown();

    createTextBoxAdminTitle();

    createTextTextArea();
    
    createTextBoxAdminRemark();

    createSearchRecordButton();

    createDeleteRecordButton();

    createEndSessionButton();

    createTextBoxRecordName();

    createTextBoxRecordEmail();

    createTextBoxSearchRecord();

    createAdminNameDropdown();

   createAndSetGridListControl();

    modifyGuiForMobile();

} // createAdminControls

// Create and set the grid list control for displaying guest records
function createAndSetGridListControl()
{
    var b_desktop = false;

    var display_guest_array = getDisplayJazzGuestRecordArray();

    defineJazzGuestsGridListControl(display_guest_array, b_desktop);

} // createAndSetGridListControl


// Modify GUI for a smartphone
function modifyGuiForMobile()
{
    if (!UtilDevice.isMobile())
    {
        debugGuestbookAdmin("modifyGuiForMobile Not mobile");

        return;
    }

    debugGuestbookAdmin("modifyGuiForMobile Mobile device detected");

    var el_guestbook_page = getElementDivGuestbookAdminPage();

    if (null == el_guestbook_page)
    {
        alert("modifyGuiForMobile Programming error Element guestbook page is null");

        return;
    }

    /* Do not work
    var html_el = document.documentElement;

    UtilDevice.openFullScreen(el_guestbook_page);

    // https://developer.mozilla.org/en-US/docs/Web/API/ScreenOrientation/lock
    screen.orientation.lock('portrait');

     */

    el_guestbook_page.style.border = 'none';

    el_guestbook_page.style.marginLeft = '0px';

    setTextBoxAdminTitleMobile();

    setTextBoxAdminRemarkMobile();

    // TODO Wrong conztol setTextBoxContactFromSizeMobile(); // Search page

} // modifyGuiForMobile

// Returns the textbox maximum number of chars (width) as strin for mobiles
function getTextBoxMaxCharsMobile()
{
    var ret_number_chars_str = '36';

    if (!UtilDevice.isMobile())
    {
        alert("getTextBoxMaxCharsMobile Not mobile. Returned value 39px")

        return ret_number_chars_str;
    }

    var screen_width = UtilDevice.screenWidth();

    var screen_height = UtilDevice.screenHeight();

    // alert("getTextBoxMaxCharsMobile width= " + screen_width.toString() + " height= " + screen_height.toString());

    if (screen_width >= 355 && screen_width < 365)
    {
        ret_number_chars_str = '34';
    }
    
    return ret_number_chars_str;

} // getTextBoxMaxCharsMobile

// Create and set text image container
function createTextImageContainer()
{
    g_display_image_text = new DisplayImageText('admin', 'id_div_admin_image_text');

    g_display_image_text.setLabelText(GuestStr.labelUploadedAllTexts());

    g_display_image_text.setTitle(GuestStr.titleUploadedAllTexts());

    var font_size = '; font-size: 10px';

    var style_label_all_text = 'clear: both; padding-left: 5px;';
    g_display_image_text.setStyleLabelAllTextString(style_label_all_text);

    var style_text_group_all = 'clear: both; overflow: hidden; background-color: black; color: white';
    g_display_image_text.setStyleTextGroupAll(style_text_group_all);

    var style_text_group_one = 'clear: both; overflow: hidden';
    g_display_image_text.setStyleTextGroupOne(style_text_group_one);

    var style_text_group_two = 'clear: both; overflow: hidden';
    g_display_image_text.setStyleTextGroupTwo(style_text_group_two);

    var style_text_one = 'float: left; padding: 5px; font-weight: bold' + font_size;
    g_display_image_text.setStylTextOneString(style_text_one);

    var style_text_two = 'float: right; padding: 5px; font-weight: bold' + font_size;;
    g_display_image_text.setStylTextTwoString(style_text_two);

    var style_text_three = 'clear:both; padding: 5px; text-align: center; font-style: italic; font-weight: bold' + font_size;;
    g_display_image_text.setStylTextThreeString(style_text_three);

    var style_text_four = 'clear:both; padding: 5px; font-style: italic; font-weight: bold' + font_size;;
    g_display_image_text.setStylTextFourString(style_text_four);

    g_display_image_text.display();

} // createTextImageContainer


// Sets the size for the update names text box
function setTextBoxAdminNamesSizeMobile()
{
    g_admin_names_text_box.setSize(getTextBoxMaxCharsMobile());

} // setTextBoxAdminNamesSizeMobile

// Create the email text box for the administrator email address
function createTextBoxAdminEmail()
{
    g_admin_email_text_box = new JazzTextBox("id_admin_email", 'id_div_admin_email');

    g_admin_email_text_box.setLabelText(GuestStr.labelAdminTextBoxEmail());

    g_admin_email_text_box.setLabelTextPositionAbove();

    g_admin_email_text_box.setSize("39");

    g_admin_email_text_box.setValue(""); 

    //QQQ g_admin_email_text_box.setOninputFunctionName("onInputTextAdminEmail");

    g_admin_email_text_box.setReadOnlyFlag(true);

    g_admin_email_text_box.setTitle(GuestStr.titleAdminTextBoxEmail());

} // createTextBoxAdminEmail

// Sets the size for the update email text box
function setTextBoxAdminEmailSizeMobile()
{
    g_admin_email_text_box.setSize(getTextBoxMaxCharsMobile());

} // setTextBoxAdminEmailSizeMobile

// TODO All with the code in a separate file JazzGuestAdminCode.js

// Creates the request login code button
function createRequestLoginCodeButton()
{
    g_request_login_code_button = new JazzButton('id_admin_button_code', 'id_div_admin_button_code');

    g_request_login_code_button.setOnclickFunctionName("onClickRequestAdminCodeButton");

    g_request_login_code_button.setCaption(GuestStr.captionButtonRequestLoginCode());

    g_request_login_code_button.setLabelText("");

    g_request_login_code_button.setTitle(GuestStr.titleButtonRequestLoginCode());

} // createRequestLoginCodeButton

// Create the figure one code text box
function createTextBoxCodeOne()
{
    g_code_one_text_box = new JazzTextBox("id_admin_code_one", 'id_div_admin_code_one');

    g_code_one_text_box.setLabelText(GuestStr.labelTextBoxCodeOne());

    g_code_one_text_box.setLabelTextPositionAbove();

    // Not working for number g_code_one_text_box.setSize("1");

    g_code_one_text_box.setValue("");

    g_code_one_text_box.setInputTypeToNumber();

    g_code_one_text_box.setNumberMin("0");

    g_code_one_text_box.setNumberMax("9");

    g_code_one_text_box.setOninputFunctionName("onInputCodeOne");

    g_code_one_text_box.setReadOnlyFlag(false);

    g_code_one_text_box.setTitle(GuestStr.titleTextBoxCodeOne());

} // createTextBoxCodeOne

// Create the figure two code text box
function createTextBoxCodeTwo()
{
    g_code_two_text_box = new JazzTextBox("id_admin_code_two", 'id_div_admin_code_two');

    g_code_two_text_box.setLabelText("");

    g_code_two_text_box.setLabelTextPositionAbove();

    // Not working for number g_code_two_text_box.setSize("1");

    g_code_two_text_box.setValue("");

    g_code_two_text_box.setInputTypeToNumber();

    g_code_two_text_box.setNumberMin("0");

    g_code_two_text_box.setNumberMax("9");

    g_code_two_text_box.setOninputFunctionName("onInputCodeTwo");

    g_code_two_text_box.setReadOnlyFlag(false);

    g_code_two_text_box.setTitle(GuestStr.titleTextBoxCodeTwo());

} // createTextBoxCodeTwo

// Create the figure three code text box
function createTextBoxCodeThree()
{
    g_code_three_text_box = new JazzTextBox("id_admin_code_three", 'id_div_admin_code_three');

    g_code_three_text_box.setLabelText("");

    g_code_three_text_box.setLabelTextPositionLeft();

    // Not working for number g_code_three_text_box.setSize("1");

    g_code_three_text_box.setValue("");

    g_code_three_text_box.setInputTypeToNumber();

    g_code_three_text_box.setNumberMin("0");

    g_code_three_text_box.setNumberMax("9");

    g_code_three_text_box.setOninputFunctionName("onInputCodeThree");

    g_code_three_text_box.setReadOnlyFlag(false);

    g_code_three_text_box.setTitle(GuestStr.titleTextBoxCodeThree());

} // createTextBoxCodeThree

// Create the figure four code text box
function createTextBoxCodeFour()
{
    g_code_four_text_box = new JazzTextBox("id_admin_code_four", 'id_div_admin_code_four');

    g_code_four_text_box.setLabelText("");

    g_code_four_text_box.setLabelTextPositionLeft();

    // Not working for number g_code_four_text_box.setSize("1");

    g_code_four_text_box.setValue("");

    g_code_four_text_box.setInputTypeToNumber();

    g_code_four_text_box.setNumberMin("0");

    g_code_four_text_box.setNumberMax("9");

    g_code_four_text_box.setOninputFunctionName("onInputCodeFour");

    g_code_four_text_box.setReadOnlyFlag(false);

    g_code_four_text_box.setTitle(GuestStr.titleTextBoxCodeFour());

} // createTextBoxCodeFour

// Create the figure five code text box
function createTextBoxCodeFive()
{
    g_code_five_text_box = new JazzTextBox("id_admin_code_five", 'id_div_admin_code_five');

    g_code_five_text_box.setLabelText("");

    g_code_five_text_box.setLabelTextPositionLeft();

    // Not working for number g_code_five_text_box.setSize("1");

    g_code_five_text_box.setValue("");

    g_code_five_text_box.setInputTypeToNumber();

    g_code_five_text_box.setNumberMin("0");

    g_code_five_text_box.setNumberMax("9");

    g_code_five_text_box.setOninputFunctionName("onInputCodeFive");

    g_code_five_text_box.setReadOnlyFlag(false);

    g_code_five_text_box.setTitle(GuestStr.titleTextBoxCodeFive());

} // createTextBoxCodeFive

// Creates the edit record button
function createEditRecordButton()
{
    g_edit_record_button = new JazzButton('id_admin_button_edit', 'id_div_admin_button_edit');

    g_edit_record_button.setOnclickFunctionName("onClickEditSelectedRecordButton");

    g_edit_record_button.setCaption(GuestStr.captionButtonEditRecordPrompt());

    g_edit_record_button.setLabelText("");

    g_edit_record_button.setTitle(GuestStr.titleButtonEditRecord());

} // createEditRecordButton

// Creates the back two button
function createBackTwoButton()
{
    g_admin_back_two_button = new JazzButton('id_admin_button_back_part_two', 'id_div_admin_button_back_part_two');

    g_admin_back_two_button.setOnclickFunctionName("onClickBackTwoButton");

    g_admin_back_two_button.setCaption(GuestStr.captionButtonBack());

    g_admin_back_two_button.setLabelText("");

    g_admin_back_two_button.setTitle(GuestStr.titleButtonBack());

} // createBackTwoButton

// Creates the forward two button
function createForwardTwoButton()
{
    g_upload_forward_two_button = new JazzButton('id_admi_button_forward_part_two', 'id_div_admin_button_forward_part_two');

    g_upload_forward_two_button.setOnclickFunctionName("onClickForwardTwoButton");

    g_upload_forward_two_button.setCaption(GuestStr.captionButtonForward());

    g_upload_forward_two_button.setLabelText("");

    g_upload_forward_two_button.setTitle(GuestStr.titleButtonForward());

} // createForwardTwoButton

// Creates the back three button (Send/Save)
function createBackThreeButton()
{
    g_admin_back_three_button = new JazzButton('id_admin_button_back_part_three', 'id_div_admin_button_back_part_three');

    g_admin_back_three_button.setOnclickFunctionName("onClickBackThreeButton");

    g_admin_back_three_button.setCaption(GuestStr.captionButtonBack());

    g_admin_back_three_button.setLabelText("");

    g_admin_back_three_button.setTitle(GuestStr.titleButtonBack());

} // createBackThreeButton

// Creates the forward three button: Save record and proceed to page Search (next) record to edit
function createForwardThreeButton()
{
    g_admin_forward_three_button = new JazzButton('id_admin_button_forward_part_three', 'id_div_admin_button_forward_part_three');

    g_admin_forward_three_button.setOnclickFunctionName("onClickEditedRecordSaveButton");

    g_admin_forward_three_button.setCaption(GuestStr.captionButtonSave());

    g_admin_forward_three_button.setLabelText("");

    g_admin_forward_three_button.setTitle(GuestStr.titleAdminButtonSave());

} // createForwardThreeButton

// Create the concert/publish date control
function createConcertPublishDatePickerControl()
{
    g_date_text_box = new JazzDatePicker('id_concert_publish_date', 'id_div_concert_publish_date');

    g_date_text_box.setLabelText("Datum");

    g_date_text_box.setSize("7");

    g_date_text_box.setLabelTextPositionAbove();

    g_date_text_box.setTitle("Datum für ein Konzert oder Hochladen-Datum.");

    g_date_text_box.setOnchangeFunctionName("eventAdministratorSelectedDate");

    g_date_text_box.startDatePicker();
  
} // createConcertPublishDatePickerControl

/* QQQQQQQQQQ
// TODO Move to JazzGuestAdminCommon.js
// Creates the upload concert dropdown control.
// The control lets the user select a concert for the image that shall be uploaded.
// This means that the concert must have been played, i.e. the date is passed
// Before a new season has started, i.e. from april to the first concert in october,
// there will be no concerts to select. For this case the control will not be created.
function createAdminConcertDropdown()
{
    // The day of the concert the concert will be in the array
    var n_days = 0; 

    var concert_array = g_season_xml.bandNamePassedDateArray(n_days);

    if (concert_array.length == 0)
    {
        // The first concert of the season has not yet taken place
        // This control will not be created and the div will be hidden
        hideElementDivAdminTextsConcert()

        return;
    }

    // TODO Not the right id
    g_admin_concert_drop_down = new JazzDropdown('id_admin_texts_concert', getIdDivAdminTextsConcert());

    var max_n_chars = 40;
    concert_array = limitStringLengthOfArray(concert_array, max_n_chars);

    g_admin_concert_drop_down.setAppendString(GuestStr.appendDropdownConcert());

    g_admin_concert_drop_down.setNameArray(concert_array);

    g_admin_concert_drop_down.setOnchangeFunctionName("eventSelectAdminConcertDropDown");

    g_admin_concert_drop_down.setLabelText(GuestStr.labelDropdownConcert());

    g_admin_concert_drop_down.setLabelTextPositionAbove();

    g_admin_concert_drop_down.setTitle(GuestStr.titleDropdownConcert());

    g_admin_concert_drop_down.setSelectOptionNumber(concert_array.length + 1);

} // createAdminConcertDropdown

QQQQ */

// TODO Move to JazzGuestUtils.js
// Limit the string length in an array
function limitStringLengthOfArray(i_array, i_max_n_chars)
{
    if (null == i_array || i_array.length == 0)
    {
        alert("limitStringLengthOfArray Invalid input: Array not defined or has no elements");

        return i_array;
    }

    if (i_max_n_chars < 10 || i_max_n_chars > 100)
    {
        alert("limitStringLengthOfArray Invalid input: Number of chars must be 10 - 100. i_max_n_chars= " + i_max_n_chars.toString());

        return i_array;
    }

    var out_array = [];

    for (var index_str=0; index_str < i_array.length; index_str++)
    {
        var current_str = i_array[index_str];

        if (current_str.length <= i_max_n_chars)
        {
            out_array[index_str] = current_str;
        }
        else
        {
            current_str = current_str.substring(0, i_max_n_chars - 4) + ' ...';

            out_array[index_str] = current_str;
        }

    }// index_str

    return out_array;

} // limitStringLengthOfArray

// Create the admin title text box
function createTextBoxAdminTitle()
{
    g_admin_title_text_box = new JazzTextBox("id_admin_texts_title", 'id_div_admin_texts_title');

    g_admin_title_text_box.setLabelText(GuestStr.labelTextBoxTitle());

    g_admin_title_text_box.setLabelTextPositionAbove();

    g_admin_title_text_box.setSize("39");

    g_admin_title_text_box.setValue("");

    g_admin_title_text_box.setOninputFunctionName("onInputTextBoxAdminTitle")

    g_admin_title_text_box.setReadOnlyFlag(false);

    g_admin_title_text_box.setTitle(GuestStr.titleTextBoxTitle());

} // createTextBoxAdminTitle

// Sets the size for the upload title text box
function setTextBoxAdminTitleMobile()
{
    g_admin_title_text_box.setSize(getTextBoxMaxCharsMobile());

} // setTextBoxAdminTitleMobile

// Creates the textarea for the guest text
function createTextTextArea()
{
    g_text_textarea = new JazzTextArea("id_admin_texts_text", "id_div_admin_texts_text", "5", "39");

    g_text_textarea.setLabelText(GuestStr.labelTextAreaText());

    g_text_textarea.setLabelTextPositionAbove();

    g_text_textarea.setValue("");

    g_text_textarea.setOninputFunctionName("onInputTextTextArea")

    g_text_textarea.setReadOnlyFlag(false);

    g_text_textarea.setTitle(GuestStr.titleTextAreaText());

} // createTextTextArea

// Create the upload remark text box
function createTextBoxAdminRemark()
{
    g_admin_remark_text_box = new JazzTextBox("id_admin_texts_remark", 'id_div_admin_texts_remark');

    g_admin_remark_text_box.setLabelText(GuestStr.labelTextBoxRemark());

    g_admin_remark_text_box.setLabelTextPositionAbove();

    g_admin_remark_text_box.setSize("39");

    g_admin_remark_text_box.setValue("");

    g_admin_remark_text_box.setReadOnlyFlag(false);

    g_admin_remark_text_box.setTitle(GuestStr.titleTextBoxRemark());

} // createTextBoxAdminRemark

// Sets the size for the upload remark text box
function setTextBoxAdminRemarkMobile()
{
    g_admin_remark_text_box.setSize(getTextBoxMaxCharsMobile());

} // setTextBoxAdminRemarkMobile

// Create button open page "Search Record"
function createSearchRecordButton()
{
    g_search_record_button = new JazzButton('id_button_search', 'id_div_button_search');

    g_search_record_button.setOnclickFunctionName("onClickOpenSearchRecordButton");

    //QQg_search_record_button.setCaption(GuestStr.captionButtonContactAdministrator());

    g_search_record_button.setCaption("Weiter zum Suchen");

    g_search_record_button.setLabelText("");

    g_search_record_button.setTitle("Titel für Weiter zum Suchen");

} // createSearchRecordButton

// Create button delete record
function createDeleteRecordButton()
{
    g_delete_record_button = new JazzButton('id_button_delete_record', 'id_div_button_delete_record');

    g_delete_record_button.setOnclickFunctionName("onClickDeleteRecordButton");

    g_delete_record_button.setCaption(GuestStr.captionButtonDeleteRecord());

    g_delete_record_button.setLabelText("");

    g_delete_record_button.setTitle(GuestStr.titleButtonDeleteRecord());

} // createDeleteRecordButton

// Create button end admin session (app)
function createEndSessionButton()
{
    g_end_session_button = new JazzButton('id_button_end_session', 'id_div_button_end_session');

    g_end_session_button.setOnclickFunctionName("onClickEndSessionButton");

    g_end_session_button.setCaption(GuestStr.captionButtonEndSession());

    g_end_session_button.setLabelText("");

    g_end_session_button.setTitle(GuestStr.titleButtonEndSession());

} // createEndSessionButton

// Create the record name text box
function createTextBoxRecordName()
{
    g_record_name_text_box = new JazzTextBox("id_record_textbox_name", 'id_div_record_textbox_name');

    g_record_name_text_box.setLabelText(GuestStr.labelAdminTextBoxNames());

    g_record_name_text_box.setLabelTextPositionAbove();

    g_record_name_text_box.setSize("39");

    g_record_name_text_box.setValue("");

    //QQ g_record_name_text_box.setPlaceholderText("Current record name");

    //QQQ g_record_name_text_box.setOninputFunctionName("onInputTextAdminNames");

    g_record_name_text_box.setReadOnlyFlag(false);

    g_record_name_text_box.setTitle(GuestStr.titleAdminTextBoxNames());

} // createTextBoxRecordName

// Sets the size for the contact from text box
function setTextBoxContactFromSizeMobile()
{
    g_record_name_text_box.setSize(getTextBoxMaxCharsMobile());

} // setTextBoxContactFromSizeMobile

// Create the contact email text box
function createTextBoxRecordEmail()
{
    g_record_email_text_box = new JazzTextBox("id_record_textbox_mail", 'id_div_record_textbox_mail');

    g_record_email_text_box.setLabelText(GuestStr.labelAdminTextBoxEmail());

    g_record_email_text_box.setLabelTextPositionAbove();

    g_record_email_text_box.setSize("39");

    g_record_email_text_box.setValue("");

    // QQQQQ g_record_email_text_box.setOninputFunctionName("onInputTextAdminEmail");

    g_record_email_text_box.setReadOnlyFlag(false);

    g_record_email_text_box.setTitle(GuestStr.titleAdminTextBoxEmail());

} // createTextBoxRecordEmail

// Create the last uploaded record text box
function createTextBoxSearchRecord()
{
    g_search_string_text_box = new JazzTextBox("id_string_search_record", 'id_div_string_search_record');

    g_search_string_text_box.setLabelText(GuestStr.labelTextBoxSearchRecordString());

    g_search_string_text_box.setLabelTextPositionAbove();

    g_search_string_text_box.setSize("29");

    g_search_string_text_box.setValue("");

    g_search_string_text_box.setPlaceholderText("Not yet implemented");

    g_search_string_text_box.setReadOnlyFlag(false);

    g_search_string_text_box.setTitle(GuestStr.titleTextBoxSearchRecordString());

} // createTextBoxSearchRecord

// Sets the size for the last uploaded record text box
function setTextBoxLastRecordSizeMobile()
{
    g_search_string_text_box.setSize(getTextBoxMaxCharsMobile());

} // setTextBoxLastRecordSizeMobile

// Creates the admin name dropdown control
function createAdminNameDropdown()
{
    g_admin_name_drop_down = new JazzDropdown('id_admin_name_dropdown', 'id_div_admin_name_dropdown');

    g_admin_name_drop_down.setNameArray(GuestStr.getAdminNameDropdownArray());

    g_admin_name_drop_down.setOnchangeFunctionName("eventSelectAdminNameDropdown");

    g_admin_name_drop_down.setLabelText(GuestStr.labelDropdownAdminName());

    g_admin_name_drop_down.setLabelTextPositionAbove();

    g_admin_name_drop_down.setTitle(GuestStr.titleDropdownAdminName());

    g_admin_name_drop_down.setSelectOptionNumber(1);

} // createAdminNameDropdown

// Define the grid list control
function defineJazzGuestsGridListControl(i_display_guest_array, i_b_desktop)
{
    g_jazz_guests_grid_list_obj = new GridList('jazz_guests', getIdDivJazzGuestsGridListContainer());

    setGridListArrays(i_display_guest_array);
    
    g_jazz_guests_grid_list_obj.setOnclickFunctionName('onClickGridListGuestRecord');

    var rec_icon_width = '50px';
    g_jazz_guests_grid_list_obj.setRecordIconWidth(rec_icon_width);

    var rec_text_width = '120px';
    g_jazz_guests_grid_list_obj.setRecordTextWidth(rec_text_width);

    g_jazz_guests_grid_list_obj.setRecordCaseOne();

    if (i_b_desktop)
    {
        g_jazz_guests_grid_list_obj.setNumberOfColumns(5);

        g_jazz_guests_grid_list_obj.setRowPosForAllRecIcon(1);
    }
    else
    {
        g_jazz_guests_grid_list_obj.setNumberOfColumns(2);

        g_jazz_guests_grid_list_obj.setRowPosForAllRecIcon(2);
    }

    getElementDivJazzGuestsGridListContainer().innerHTML = g_jazz_guests_grid_list_obj.getHtmlString();

} // defineJazzGuestsGridListControl

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////// End Create Controls /////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////