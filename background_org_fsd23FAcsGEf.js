'use strict';

// get current script version
var s_version = "0.0";
var getJSON = function(url, callback) {
	var xhr = new XMLHttpRequest();
	xhr.open('GET', url, true);
	xhr.responseType = 'json';
	xhr.onload = function() {
	  var status = xhr.status;
	  if (status === 200) {
		callback(null, xhr.response);
	  } else {
		callback(status, xhr.response);
	  }
	};
	xhr.send();
};

getJSON('https://yetj.net/esl/script/version.json?'+Math.random(), function(err, data) {
	if (err !== null) {
		console.log('Something went wrong: ' + err);
	} 
	else {
		s_version = data.version;
	}
});

// end version


jQuery(document).ready(function () {

	var ESLuserID = 0;
	var ESLuserName = "";
	var ESLsectionID = 0;
	var ESLsectionName = "";
	var Navnodes = "";
	var Slugs = "";
	var PPReasons = "";
	var LJReasons = "";
	var MComments = "";
	var Tickets = "";
	var TicketsMove = "";
	var ParsedNavnodes = {};
	var ParsedSlugs = {};
	var ParsedPPReasons = {};
	var ParsedLJReasons = {};
	var ParsedMComments = {};
	var ParsedTicketsMove = {};
	var ParsedTickets = {};
	var NavnodesLeftRight = 0;
	var OldBracketLink = 1;
	var AMBracketLink = 1;
	var MatchAutoLoadChat = 0;
	var MatchAutoLoadLog = 0;
	var MatchGiveWin = 0;
	var FFA_Manager_Tab_helper = 1;
	var AdminTicketAutoReload = 0;
	var AdminTicketSoundNotification = 0;
	var AdminTicketAutoReloadTime = 5;
	var LMLinkCut = 1;
	var LMDisplayCupName = 1;
	var LMLinkCutStart = 5;
	var LMLinkCutLength = 2;
	
	try {
		var realID = parseInt(jQuery('.userbox__profile__nickname').closest('a').attr('href').replace("/player/","").replace("/",""));
		
		if (realID == 4518521) {
			console.log("Hi!");
			//return;
		}
	}
	catch (e) {
		console.log('> Error: Parsing issues...');
	}

	var loc = window.location.pathname;
	var page = "";
	var page_game = "";
	var options = null;
	
	jQuery.fn.LoadSettings = function () {
		ESLuserID = localStorage['ESLuserID'];
		ESLuserName = localStorage['ESLuserName'];
		ESLsectionID = localStorage['ESLsectionID'];
		ESLsectionName = localStorage['ESLsectionName'];
		Navnodes = localStorage['Navnodes'];
		Slugs = localStorage['Slugs'];
		PPReasons = localStorage['PPReasons'];
		LJReasons = localStorage['LJReasons'];
		MComments = localStorage['MComments'];
		Tickets = localStorage['Tickets'];
		TicketsMove = localStorage['TicketsMove'];
		NavnodesLeftRight = localStorage['NavnodesLeftRight'];
		OldBracketLink = localStorage['OldBracketLink'];
		AMBracketLink = localStorage['AMBracketLink'];
		MatchAutoLoadChat = localStorage['MatchAutoLoadChat'];
		MatchAutoLoadLog = localStorage['MatchAutoLoadLog'];
		MatchGiveWin = localStorage['MatchGiveWin'];
		FFA_Manager_Tab_helper = localStorage['FFA_Manager_Tab_helper'];
		AdminTicketAutoReload = localStorage['AdminTicketAutoReload'];
		AdminTicketSoundNotification = localStorage['AdminTicketSoundNotification'];
		AdminTicketAutoReloadTime = localStorage['AdminTicketAutoReloadTime'];
		LMLinkCut = localStorage['LMLinkCut'];
		LMDisplayCupName = localStorage['LMDisplayCupName'];
		LMLinkCutStart = localStorage['LMLinkCutStart'];
		LMLinkCutLength = localStorage['LMLinkCutLength'];
		
		jQuery('.AdminTicketSoundNotification').text(localStorage['soundNotification']);
		
		if ( ESLuserID == null ) { ESLuserID = 0; }
		if ( ESLuserName == null ) { ESLuserName = ""; }
		if ( ESLsectionID == null ) { ESLsectionID = 0; }
		if ( ESLsectionName == null ) { ESLsectionName = ""; }
		if ( Navnodes == null ) { Navnodes = ""; }
		if ( Slugs == null ) { Slugs = ""; }
		if ( PPReasons == null ) { PPReasons = ""; }
		if ( LJReasons == null ) { LJReasons = ""; }
		if ( MComments == null ) { MComments = ""; }
		if ( Tickets == null ) { Tickets = ""; }
		if ( TicketsMove == null ) { TicketsMove = ""; }
		if ( ParsedNavnodes == null ) { ParsedNavnodes = {}; }
		if ( ParsedSlugs == null ) { ParsedSlugs = {}; }
		if ( ParsedPPReasons == null ) { ParsedPPReasons = {}; }
		if ( ParsedLJReasons == null ) { ParsedLJReasons = {}; }
		if ( ParsedTickets == null ) { ParsedTickets = {}; }
		if ( ParsedTicketsMove == null ) { ParsedTicketsMove = {}; }
		if ( NavnodesLeftRight == null ) { NavnodesLeftRight = 0; }
		if ( OldBracketLink == null ) { OldBracketLink = 1; }
		if ( AMBracketLink == null ) { AMBracketLink = 1; }
		if ( MatchAutoLoadChat == null ) { MatchAutoLoadChat = 0; }
		if ( MatchAutoLoadLog == null ) { MatchAutoLoadLog = 0; }
		if ( MatchGiveWin == null ) { MatchGiveWin = 0; }
		if ( FFA_Manager_Tab_helper == null ) { FFA_Manager_Tab_helper = 1; }
		if ( AdminTicketAutoReload == null ) { AdminTicketAutoReload = 0; }
		if ( AdminTicketSoundNotification == null ) { AdminTicketSoundNotification = 0; }
		if ( AdminTicketAutoReloadTime == null ) { AdminTicketAutoReloadTime = 5; }
		if ( LMLinkCut == null ) { LMLinkCut = 1; }
		if ( LMDisplayCupName == null ) { LMDisplayCupName = 1; }
		if ( LMLinkCutStart == null ) { LMLinkCutStart = 5; }
		if ( LMLinkCutLength == null ) { LMLinkCutLength = 2; }
		
		jQuery('#ESLuserName').val( ESLuserName );
		jQuery('#ESLuserID').val( ESLuserID );
		jQuery('#ESLsectionID').val( ESLsectionID );
		jQuery('#ESLsectionName').val( ESLsectionName );
		
		try {
			ParsedNavnodes = JSON.parse(Navnodes);
		
			jQuery('#NavnodeTable tbody').html('');
			for (var Navnode in ParsedNavnodes) {
				var description = unescape(ParsedNavnodes[Navnode][0]);
				var navnode_id = unescape(ParsedNavnodes[Navnode][1]);
				
				var tmp = '<tr><td><input type="text" value="'+description+'" style="width:100px;" /></td><td><input type="text" value="'+navnode_id+'" style="width:400px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="NavnodeRemove">&times;</span></td></tr>';
				jQuery('#NavnodeTable tbody').append(tmp);
			}
		}
		catch (e) {
			console.log('> Error: Unsuccessful parsing Navnodes...');
		}
		
		try {
			ParsedSlugs = JSON.parse(Slugs);
		
			jQuery('#SlugTable tbody').html('');
			for (var Slug in ParsedSlugs) {
				var description = unescape(ParsedSlugs[Slug][0]);
				var slug_id = unescape(ParsedSlugs[Slug][1]);
				
				var tmp = '<tr><td><input type="text" value="'+description+'" style="width:200px;" /></td><td><input type="text" value="'+slug_id+'" style="width:200px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="SlugRemove">&times;</span></td></tr>';
				jQuery('#SlugTable tbody').append(tmp);
			}
		}
		catch (e) {
			console.log('> Error: Unsuccessful parsing Slugs...');
		}
		
		try {
			ParsedPPReasons = JSON.parse(PPReasons);
			
			jQuery('#PPReasonsTable tbody').html('');
			for (var PPReason in ParsedPPReasons) {
				var reason = unescape(ParsedPPReasons[PPReason][0]);
				var points = unescape(ParsedPPReasons[PPReason][1]);
				
				var tmp = '<tr><td><input type="text" value="'+reason+'" style="width:300px;" /></td><td><input type="number" value="'+points+'" style="width:40px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="PPReasonsRemove">&times;</span></td></tr>';
				jQuery('#PPReasonsTable tbody').append(tmp);
			}
		}
		catch (e) {
			console.log('> Error: Unsuccessful parsing PPReasons...');
		}
		
		try {
			ParsedLJReasons = JSON.parse(LJReasons);
			
			jQuery('#LJReasonsTable tbody').html('');
			for (var LJReason in ParsedLJReasons) {
				var reason = unescape(ParsedLJReasons[LJReason]);
				
				var tmp = '<tr><td><input type="text" value="'+reason+'" style="width:300px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="LJReasonsRemove">&times;</span></td></tr>';
				jQuery('#LJReasonsTable tbody').append(tmp);
			}
		}
		catch (e) {
			console.log('> Error: Unsuccessful parsing LJReasons...');
		}
		
		try {
			ParsedMComments = JSON.parse(MComments);
			
			jQuery('#MCommentsTable tbody').html('');
			for (var MComment in ParsedMComments) {
				var title = unescape(ParsedMComments[MComment][0]);
				var content = unescape(ParsedMComments[MComment][1]);
				
				var tmp = '<tr>\
				<td><input type="text" value="'+title+'" style="width:200px;" /></td>\
				<td><textarea rows="5" cols="40" style="width:300px;">'+content+'</textarea></td>\
				<td class="settings_right"><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="MCommentsRemove">&times;</span></td></tr>';
				jQuery('#MCommentsTable tbody').append(tmp);
			}
		}
		catch (e) {
			console.log('> Error: Unsuccessful parsing MComments...');
		}
		
		try {
			ParsedTickets = JSON.parse(Tickets);
			
			jQuery('#TicketsTable tbody').html('');
			for (var Ticket in ParsedTickets) {
				
				var title = unescape(ParsedTickets[Ticket][0]);
				var content = unescape(ParsedTickets[Ticket][1]);
				
				var tmp = '<tr>\
				<td><input type="text" value="'+title+'" style="width:200px;" /></td>\
				<td><textarea rows="5" cols="40" style="width:300px;">'+content+'</textarea></td>\
				<td class="settings_right"><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="TicketsRemove">&times;</span></td></tr>';
				jQuery('#TicketsTable tbody').append(tmp);
			}
		}
		catch (e) {
			console.log('> Error: Unsuccessful parsing Tickets...');
		}
		
		try {
			ParsedTicketsMove = JSON.parse(TicketsMove);
			
			jQuery('#TicketsMoveTable tbody').html('');
			for (var TicketMove in ParsedTicketsMove) {
				
				var description = unescape(ParsedTicketsMove[TicketMove][0]);
				var adminsquad = unescape(ParsedTicketsMove[TicketMove][1]);
				
				var tmp = '<tr><td><input type="text" value="'+description+'" style="width:200px;" /></td><td><input type="text" value="'+adminsquad+'" style="width:100px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="SlugRemove">&times;</span></td></tr>';
				jQuery('#TicketsMoveTable tbody').append(tmp);
			}
		}
		catch (e) {
			console.log('> Error: Unsuccessful parsing Tickets Move...');
		}
		
		if (NavnodesLeftRight == 0) { 
			jQuery('input[name="NavnodesLeftRight"][value="left"]').prop('checked', true);
		}
		else {
			jQuery('input[name="NavnodesLeftRight"][value="right"]').prop('checked', true);
		}
		jQuery('#OldBracketLink').prop('checked', OldBracketLink == 1 ? true : false);
		jQuery('#AMBracketLink').prop('checked', AMBracketLink == 1 ? true : false);
		jQuery('#MatchAutoLoadChat').prop('checked', MatchAutoLoadChat == 1 ? true : false);
		jQuery('#MatchAutoLoadLog').prop('checked', MatchAutoLoadLog == 1 ? true : false);
		jQuery('#MatchGiveWin').prop('checked', MatchGiveWin == 1 ? true : false);
		jQuery('#FFA_Manager_Tab_helper').prop('checked', FFA_Manager_Tab_helper == 1 ? true : false);
		jQuery('#AdminTicketAutoReload').prop('checked', AdminTicketAutoReload == 1 ? true : false);
		jQuery('#AdminTicketSoundNotification').prop('checked', AdminTicketSoundNotification == 1 ? true : false);
		jQuery('#AdminTicketAutoReloadTime').val( AdminTicketAutoReloadTime );
		jQuery('#LMLinkCut').prop('checked', LMLinkCut == 1 ? true : false);
		jQuery('#LMDisplayCupName').prop('checked', LMDisplayCupName == 1 ? true : false);
		jQuery('#LMLinkCutStart').val( LMLinkCutStart );
		jQuery('#LMLinkCutLength').val( LMLinkCutLength );
		
		options = {ESLuserName: ESLuserName, ESLuserID: ESLuserID, ESLsectionID: ESLsectionID, ESLsectionName: ESLsectionName, Navnodes: ParsedNavnodes, Slugs: ParsedSlugs, PPReasons: ParsedPPReasons, LJReasons: ParsedLJReasons, MComments: ParsedMComments, TicketsMove: ParsedTicketsMove, Tickets: ParsedTickets, LMLinkCut: LMLinkCut, LMDisplayCupName: LMDisplayCupName, NavnodesLeftRight: NavnodesLeftRight, OldBracketLink: OldBracketLink, AMBracketLink: AMBracketLink, MatchAutoLoadChat: MatchAutoLoadChat, MatchAutoLoadLog: MatchAutoLoadLog, MatchGiveWin: MatchGiveWin, FFA_Manager_Tab_helper: FFA_Manager_Tab_helper, AdminTicketAutoReload: AdminTicketAutoReload, AdminTicketSoundNotification: AdminTicketSoundNotification, AdminTicketAutoReloadTime: AdminTicketAutoReloadTime, LMLinkCutStart: LMLinkCutStart, LMLinkCutLength: LMLinkCutLength};
	};
	
	jQuery(this).LoadSettings();
	
	
	jQuery.fn.checkFilled = function () {
		
		setTimeout(function() {
			if (ESLuserID == 0 || ESLuserName == "" || ESLsectionID == 0 || ESLsectionName == "") {
				alert('You have to fill these data in script (ESL Admin Helper) Options:\n- ESL nickname, \n- ESL ID, \n- Section ID \n- Section Name \n\nIf you don\'t do this, script will not work correctly!');
			}
		}, 1000);
	}

	jQuery.fn.addPredefinedException = function (x, contestant) {
		var lastMatchLink = '';
		var lastMatchID = '';
		
		try {
			lastMatchID = localStorage['lastMatch_' + contestant];
			if (lastMatchID > 0) {
				lastMatchLink = window.location.origin + '/match/' + lastMatchID;
			}
		} 
		catch (e) {}
		
		try {
			var reason = unescape(ParsedPPReasons[x][0]);
			var points = unescape(ParsedPPReasons[x][1]);
			
			jQuery('[name="admindescription"]').val('Penalty Points: '+points+'\nReason: '+reason+'\nLink: '+lastMatchLink+' \n\n'+ESLuserName+' ['+ESLuserID+':'+ESLsectionID+' - '+ESLsectionName+']'); 
			jQuery('[name="points"]').val(points);
			jQuery('[name="match"]').val(lastMatchID);
			jQuery('[name="exception_other"]').val(reason);
		}
		catch (e) {
			console.log('> Error 7429');
		}
	}

	jQuery.fn.adminComment = function (x, txt) {
		if (x == 999) {
			jQuery('[name=body]').val("\n\n"+ESLuserName+" ["+ESLuserID+":"+ESLsectionID+" - "+ESLsectionName+"]");
		}
		else if (x == 1) {
			jQuery('[name=body]').val("b[Leaguebans Lifted/Removed]b\n\nspoiler[\n\n]spoiler\n\n"+ESLuserName+" ["+ESLuserID+":"+ESLsectionID+" - "+ESLsectionName+"]");
		}
		else if (x == 2) {
			jQuery('[name=body]').val("b[Gameaccount removal]b\n\ncreated: \nGameaccount lol_summoner_name_eu_west:\nTicket: https://play.eslgaming.com/support/_______/\n\n"+ESLuserName+" ["+ESLuserID+":"+ESLsectionID+" - "+ESLsectionName+"]");
		}
		else {
			jQuery('[name=body]').val(txt);
		}
	}
	
	jQuery.fn.cleanOldLocalstorage = function () {
		var d = new Date();
		var dateSaved = localStorage['date'];
		var dateNow = d.getFullYear() + '.' + (d.getMonth()+1) + '.' + d.getDate();
		
		if (dateSaved != dateNow) {
			for ( var i = 0; i < localStorage.length; ++i ) {
				if (localStorage.key(i).indexOf('lastMatch_') !== -1) {
					localStorage.removeItem(localStorage.key(i));
				}
			}
			console.log('> Old unused localstorage cleaned...');
		}
	}
	
	jQuery.fn.loadScript = function () {
		setTimeout(function() {
			/*
			if (jQuery('#userbar_admin_details .userbar_tablecell:first ul').length > 0) {
				jQuery('#userbar_admin_details .userbar_tablecell:first ul').append('<li class="userbar_row_title">yetj Script v.'+s_version+'</li>');
				jQuery('#userbar_admin_details .userbar_tablecell:first ul').append('<li class="userbar_row"><a class="userbar_row content content_thin" href="#" id="script_settings">Script Settings</a></li>');
				
			}
			else {
				jQuery(this).loadScript();
			}
			*/
			//admin perms enabled
			if (jQuery('#adminPanel').length > 0) {
				jQuery('#adminPanel').append('<div style="margin-top: 10px;"><div class="category-title" style="text-transform: none;">yetj Script v.'+s_version+'</div><a href="#" id="script_settings" class="category-item">Script settings</a></div>');
				
				if (jQuery('.settings_overlay').length == 0) {
					jQuery('body').append('<div class="settings_overlay" id="settings_overlay" style="display:none;"><div class="settings_content"></div></div>');
					jQuery('.settings_content').html(jQuery(this).SettingsContent());
				}
				
				jQuery(this).cleanOldLocalstorage();
				jQuery(this).loadOwnNavnodes();
				
				if (OldBracketLink == 1) {
					jQuery(this).addOldBracketLink();
				}
			}
			else {
				jQuery(this).loadScript();
			}
		}, 1000);
	}
	
	jQuery.fn.addOldBracketLink = function () {
		var bracketLinkObject = jQuery('#contentmenu').find('a[href*="/bracket/"');
		
		if (bracketLinkObject.length > 0 && jQuery('.oldBracket').length == 0) {
			try {
				var newBracketLink = jQuery(bracketLinkObject).attr('href');
				var oldBracketLink = newBracketLink.replace('/bracket/', '/rankings/');
				
				var oldBracketActive = "";
				
				if ( /(\/rankings\/)/.test(window.location) ) {
					jQuery('#contentmenu .highlight').removeClass('highlight');
					oldBracketActive = 'highlight';
				}
				
				jQuery(bracketLinkObject).parent().after('<li class="oldBracket ' +oldBracketActive+'"><a href="'+oldBracketLink+'?killcache=true" title="Old bracket" target="_parent"><div class="button">Old&nbsp;bracket</div><div class="adminsOnly">(For admins only)</div></a></li>');
				}
			catch (e) {
				console.log('Something went wrong: addOldBracketLink');
			}
		}
	}
	
	jQuery.fn.loadOwnNavnodes = function () {
		
		if (Object.keys(ParsedNavnodes).length > 0) {
			for(var Navnode in ParsedNavnodes) {
				var temp = '<div class="userbar_item chatbar_item" style="width: auto;"><a class="userbar_link" href="'+unescape(ParsedNavnodes[Navnode][1])+'"><div class="userbar_caption" style="padding-left:2px;">'+unescape(ParsedNavnodes[Navnode][0])+'</div></a></div>';
				
				if (NavnodesLeftRight == 1) {
					jQuery('#userbar_admin').before(temp);
					jQuery('#userbar_admin').before('<div class="userbar_left_line"></div>');
				}
				else {
					jQuery('#userbar_admin').after(temp);
					jQuery('#userbar_admin').after('<div class="userbar_left_line"></div>');
				}
			}
		}
	}
	
	jQuery(this).loadScript();
	
	/**
	 * jQuery.fn.sortElements - https://rawgit.com/padolsey/jQuery-Plugins/master/sortElements/jquery.sortElements.js
	 * --------------
	 * @author James Padolsey (http://james.padolsey.com)
	 * @version 0.11
	 * @updated 18-MAR-2010
	 * --------------
	 * @param Function comparator:
	 *   Exactly the same behaviour as [1,2,3].sort(comparator)
	 *   
	 * @param Function getSortable
	 *   A function that should return the element that is
	 *   to be sorted. The comparator will run on the
	 *   current collection, but you may want the actual
	 *   resulting sort to occur on a parent or another
	 *   associated element.
	 *   
	 *   E.g. $('td').sortElements(comparator, function(){
	 *      return this.parentNode; 
	 *   })
	 *   
	 *   The <td>'s parent (<tr>) will be sorted instead
	 *   of the <td> itself.
	 */
	jQuery.fn.sortElements=function(){var a=[].sort;return function(b,c){c=c||function(){return this};var d=this.map(function(){var a=c.call(this),b=a.parentNode,d=b.insertBefore(document.createTextNode(""),a.nextSibling);return function(){if(b===this)throw new Error("You can't sort elements if any one is a descendant of another.");b.insertBefore(this,d),b.removeChild(d)}});return a.call(this,b).each(function(a){d[a].call(c.call(this))})}}();
	
	/*
	 * START Get needed info about teams
	 */

	if(/(admin_barrages\/add)/.test(window.location)/* && /(fakesuspicion|unlimited)/.test(window.location)*/) {
		jQuery(this).checkFilled();
		var added = false;
		jQuery('input[name="contestant"]:last').attr('size', 30);
		jQuery('[name="mailcomment"]').attr('rows', 3);
		jQuery('[name="admincomment"]').height(200);
		jQuery('[name="admincomment"], [name="publiccomment"], [name="mailcomment"]').width(350);
		
		jQuery(document).on('click', '.actionInsert', function() {
			var optionId = jQuery(this).data('id');
			if (!added) {
				jQuery('input[name="contestant"]:last').after('<br />');
				added = true;
			}
			
			if (optionId == 1) {
				jQuery('[name="publiccomment"]').val("Your account has been locked for fake account suspicion.\nPlease open a support ticket for more information regarding the lock.")
				jQuery('[name="mailcomment"]').val("Your account has been locked for fake account suspicion.\nPlease open a support ticket for more information regarding the lock.")
				jQuery('[name="admincomment"]').val("b[Fake account suspicion:]b\n\nLinks:\n#1: https://play.eslgaming.com/player/____\n#2: https://play.eslgaming.com/player/____\n\nEvidence: \n- \n- \n\n"+ESLuserName+" ["+ESLuserID+":"+ESLsectionID+" - "+ESLsectionName+"]");
			}
			else if (optionId == 2) {
				jQuery('[name="publiccomment"]').val("");
				jQuery('[name="mailcomment"]').val("");
				jQuery('[name="title"]').val("offense");
				jQuery('[name="admincomment"]').val("b[Insult Level XXX]b \n\nspoiler[\n\n]spoiler\n\nurl[Link][Location]url\nurl[Link][Match]url\nurl[Link][Ticket]url\n\n"+ESLuserName+" ["+ESLuserID+":"+ESLsectionID+" - "+ESLsectionName+"]");
				
			}
			return false;
		});
		jQuery('[name="admincomment"]').after('<a href="" class="actionInsert" data-id="2">&raquo; Insult</a><br />');
		jQuery('[name="admincomment"]').after('<br /><a href="" class="actionInsert" data-id="1">&raquo; Fake account suspicion</a><br />');
	}	
	if(/(reject_reason)/.test(window.location)) {
		jQuery(this).checkFilled();
		jQuery(document).on('click', '.actionInsert', function() {
			var optionId = jQuery(this).data('id');
			jQuery('[name="reason"]').val(unescape(ParsedLJReasons[optionId]));
			return false;
		});
		
		setTimeout(function() {
			jQuery('[name="reason"]').parent().append('<br /><strong>Custom reasons:</strong><br />');
			for(var LJReason in ParsedLJReasons) {
				jQuery('[name="reason"]').parent().append('<a href="" class="actionInsert" data-id="'+LJReason+'">&raquo; '+unescape(ParsedLJReasons[LJReason])+'</a><br/>');
			}
			jQuery('[name="reason"]').parent().append('<br />');
		}, 500);
	}
	if(/(add_comment)/.test(window.location) || /(comment=0\&admin=1)/.test(window.location)) {
		jQuery(this).checkFilled();
		jQuery(document).on('click', '.actionInsert', function(e) {
			e.preventDefault();
			var optionId = jQuery(this).data('id');
			jQuery(this).adminComment(optionId, null);
			return false;
		});
		
		jQuery('[name="body"]').after('<div style="float:right;">\
									<a href="" class="actionInsert" data-id="1">&raquo; leaguebans</a><br />\
									<a href="" class="actionInsert" data-id="2">&raquo; gameaccount</a><br />\
									<a href="" class="actionInsert" data-id="999">&raquo; signature</a><br />\
								</div>');
	}
	if(/(admin_exceptions)/.test(window.location)) {
		jQuery(this).checkFilled();
		var currentLink = loc.split('/');
		var contestant = parseInt(currentLink[currentLink.length-2]);
		
		jQuery(document).on('click', '.actionInsert', function() {
			var optionId = jQuery(this).data('id');
			jQuery(this).addPredefinedException(optionId, contestant);
			return false;
		});
		
		jQuery('[name="admindescription"]').height(100);
		jQuery('[name="admindescription"]').width(400);
		
		setTimeout(function() {
			jQuery('[name="admindescription"]').parent().append('<br /><strong>Custom reasons:</strong><br />');
			for(var PPReason in ParsedPPReasons) {
				jQuery('[name="admindescription"]').parent().append('<a href="" class="actionInsert" data-id="'+PPReason+'">&raquo; '+unescape(ParsedPPReasons[PPReason][0])+'</a><br/>');
			}
		}, 1000);
	}
	
	if(/(admin_leaguejoins)/.test(window.location) && !(/(reject_reason)/.test(window.location))) {
		var contestantLink = "";
		var contestantLinkSplitted = [];
		var contestantType = "";
		var contestantID = 0;
		var contestantLeaguejoinsLink = "";
		var contestantLeaguejoinsNewLine = "";
		
		jQuery('table').find('tr').each(function(e) {
			if (e > 0) {
				try {
					contestantLink = jQuery(this).find('td').eq(1).find('a').attr('href');
					contestantLinkSplitted = contestantLink.split('/');
					
					contestantType = contestantLinkSplitted[contestantLinkSplitted.length-3];
					contestantID = contestantLinkSplitted[contestantLinkSplitted.length-2];
					contestantLinkSplitted.splice( contestantLinkSplitted.length-3, 2);
					
					contestantLinkSplitted.push(contestantType);
					contestantLinkSplitted.push('leaguejoins');
					contestantLinkSplitted.push(contestantID);
					contestantLinkSplitted.push('');
					
					contestantLeaguejoinsLink = contestantLinkSplitted.join('/');
					
					
					if (jQuery(this).find('td').eq(3).find(':contains("Memberlist")').length) {
						contestantLeaguejoinsNewLine = '<br />';
					}
					else {
						contestantLeaguejoinsNewLine = '';
					}
					jQuery(this).find('td').eq(3).append(contestantLeaguejoinsNewLine + '<a href="' + contestantLeaguejoinsLink + '" class="TextSP">&raquo; Leaguejoins</a>');
				}
				catch(e) {
					
				} 
			}
		});
	}

	if(/(\/admin_swiss\/matches)/.test(window.location)) {
		jQuery('#swissLeaguePage table tbody').find('.match-status--unplayed').each(function(){
			jQuery(this).parent().parent().find('td').eq(7).append(' <span class="giveRandomSwissWin" title="Give Random Win">&raquo;give</span>');
		});
		
		jQuery(document).on('click', '.giveRandomSwissWin', function() {
			if (ESLuserName == "yetjX" || confirm("Are you sure you want to give random win?")) {
				
				var admin_match_id = jQuery(this).parent().parent().find('td').eq(1).text().trim();
				var admin_match_link = window.location.origin+'/'+jQuery(this).parent().parent().find('td').eq(8).find('a').attr('href');
				var row = jQuery(this).parent().parent();
				
				jQuery(this).remove();
				
				jQuery('body').append('<iframe style="display:none;" class="giveWinToPlayerContent_'+admin_match_id+'" src="'+admin_match_link+'"></iframe>');
				
				jQuery('.giveWinToPlayerContent_'+admin_match_id).on('load', () => {
					
					var iframe = jQuery('.giveWinToPlayerContent_'+admin_match_id).contents();
					var winVal = 1;
					
					jQuery.fn.checkBOx = function () {
						var boX = jQuery(iframe).find('td:contains("best_of")').parent().find('td').eq(1).find('input').eq(1).val();
						
						if (boX == 1) { winVal = 1; }
						else if (boX == 3) { winVal = 2; }
						else if (boX == 5) { winVal = 3; }
						else if (boX == 7) { winVal = 4; }
						else { winVal = 1; }
					}
					jQuery(this).checkBOx();
					
					var state = jQuery(iframe).find('[name="status"]').val();
					var result1 = jQuery(iframe).find('table').find(':contains("round1team1")').eq(2).parent().find('td').eq(1).find('input').eq(1).val();
					var result2 = jQuery(iframe).find('table').find(':contains("round1team1")').eq(2).parent().find('td').eq(1).find('input').eq(1).val();
					
					if (state == "closed") {
						jQuery(row).find('td').eq(7).append('<span class="giveRandomSwissWinERROR" title="Match is in closed state...">&raquo;error</span>');
						jQuery(row).find('td').eq(3).find('span').eq(0).removeClass('match-status--unplayed');
						jQuery(row).find('td').eq(3).find('span').eq(0).text('closed');
						jQuery('.giveWinToPlayerContent_'+admin_match_id).remove();
						return;
					}
					
					if (result1 == "1" || result2 == "1" ) {
						jQuery(row).find('td').eq(7).append('<span class="giveRandomSwissWinERROR" title="Match have entered result, check it manually...">&raquo;error</span>');
						jQuery(row).find('td').eq(3).find('span').eq(0).removeClass('match-status--unplayed');
						jQuery('.giveWinToPlayerContent_'+admin_match_id).remove();
						return;
					}
					
					jQuery(iframe).find('[name="status"]').val('closed');
					jQuery(iframe).find('[name="defaultwin"]').val('none');
					jQuery(iframe).find('[name="debug"]').val('true');
					jQuery(iframe).find('[name="calculate"]').val('yes');
					
					var winner = Math.floor(Math.random() * 2) + 1;
					
					if (winner == 1) {
						jQuery(iframe).find('table').find(':contains("round1team1")').eq(2).parent().find('td').eq(1).find('input').eq(1).val(winVal);
						jQuery(iframe).find('table').find(':contains("round1team2")').eq(2).parent().find('td').eq(1).find('input').eq(1).val('0');
					}
					else if (winner == 2) {
						jQuery(iframe).find('table').find(':contains("round1team1")').eq(2).parent().find('td').eq(1).find('input').eq(1).val('0');
						jQuery(iframe).find('table').find(':contains("round1team2")').eq(2).parent().find('td').eq(1).find('input').eq(1).val(winVal);
					}
					jQuery(iframe).find('table').find('td:contains("exception")').eq(1).parent().find('td').eq(1).find('select').eq(0).val('0');
					jQuery(iframe).find('input[type="checkbox"]').prop('checked', true);
					jQuery(iframe).find('input[type="checkbox"]#isDefWin').prop('checked', false);
					
					setTimeout(function(){
						jQuery(iframe).find('form').eq(0).submit();
						setTimeout(function(admin_match_id, row){
							jQuery(row).find('td').eq(3).find('span').eq(0).removeClass('match-status--unplayed');
							jQuery(row).find('td').eq(3).find('span').eq(0).text('closed');
							jQuery('.giveWinToPlayerContent_'+admin_match_id).remove();
							jQuery(row).find('td').eq(7).append('<span class="giveRandomSwissWinOK">ok!</span>');
						}.bind(this, admin_match_id, row), 400);
					}, 200);
				});
			}
		});
	}
	
	if(/(\/admin_swiss\/ranking)/.test(window.location)) {
		jQuery('#swissLeaguePage table').before('<span class="uncheckAllAway">&raquo; Uncheck all "Away" players</span>');
		
		jQuery(document).on('click', '.uncheckAllAway', function() {
			if (confirm("Do you want to uncheck all Away players?")) {
				jQuery("input[type='checkbox']:checked").not(":disabled").each(function() {
					jQuery(this).click();
				});
			}
		});
	}
	
	if(/(\/match\/[0-9]+)/.test(window.location)) {
		if (jQuery('textarea').length > 0) {
			jQuery('textarea').css('display', 'inline-block');
			jQuery('textarea').after('<div class="ownComments" style="text-align: left;display: inline-block;"></div>');
			
			jQuery(document).on('click', '.clickable', function() {
				var id = jQuery(this).data('id');
				
				try {
					jQuery('textarea').val(unescape(ParsedMComments[id][1]));
				}
				catch (e) {
					console.log("> Error: 5109");
				}
				return false;
			});
			
			if (Object.keys(ParsedMComments).length > 0) {
				setTimeout(function() {
					jQuery('.ownComments').append('<strong>Custom answers:</strong><br />');
					for(var MComment in ParsedMComments) {
						jQuery('.ownComments').append('<span class="clickable" data-id="'+MComment+'">&raquo; '+unescape(ParsedMComments[MComment][0])+'</a><br/>');
					}
				}, 1000);
			}
		}
		
		if (MatchGiveWin == 1) {
			var content = '<div class="giveWinMatch"><span class="giveWinToPlayer giveWinTo3">Give random win</span><br><span class="giveWinToPlayer giveWinTo1">Give win to player 1</span> | <span class="giveWinToPlayer giveWinTo2">Give win to player 2</span><br><span class="giveWinToPlayer openMatch">Open match</span></div>';

			jQuery('.TitleB').before(content);
			jQuery('body').append('<iframe style="display:none;" id="giveWinToPlayerContent" class="giveWinToPlayerContent" src=""></iframe>');
			//jQuery('body').append('<iframe style="/*display:none;*/width:100%;height:900px;" id="giveWinToPlayerContent" class="giveWinToPlayerContent" src=""></iframe>');
			
			if(/(\/fifa\/playstation\/)/.test(window.location)) {
				jQuery('.giveWinMatch').append('&nbsp;| <span class="giveWinToPlayer requestEAlobby">Request EA lobby</span>');
			}
			
			jQuery(document).on('click', '.giveWinToPlayer', function(e) {
				
				var winner = 0;
				var txt = "";
				var action = "";
				
				if (jQuery(this).hasClass('giveWinTo1')) {
					winner = 1;
					action = "close";
					txt = "Do you want to give win to contestant "+winner+"?\nThis action will close the match!";
				}
				else if (jQuery(this).hasClass('giveWinTo2')) {
					winner = 2;
					action = "close";
					txt = "Do you want to give win to contestant "+winner+"?\nThis action will close the match!";
				}
				else if (jQuery(this).hasClass('giveWinTo3')) {
					winner = Math.floor(Math.random() * 2) + 1;
					action = "close";
					txt = "Do you want to give random win?\nThis action will close the match!";
				}
				else if (jQuery(this).hasClass('openMatch')) {
					action = "open";
					txt = "Do you want to open that match?";
				}
				else if (jQuery(this).hasClass('requestEAlobby')) {
					action = "integration";
					var fifa_integration_request_new_lobby = window.location.href.replace('/match/','/gameintegration_ea/requestLobby/');
					jQuery('.giveWinToPlayerContent').attr("src", adminMatchLink);
					
					if (confirm("Do you want to request new EA lobby?")) {
						jQuery('.giveWinToPlayerContent').attr("src", fifa_integration_request_new_lobby);
						alert("New lobby has been requested!");
					}
					return;
				}
				
				if (winner == 0 && action == "close" || action == "integration") {
					alert('You have choosen something wrong :(');
				}
				else {
					if (ESLuserName == "yetjX" || confirm(txt)) {
						
						var adminMatchLink = window.location.href.replace('/match/','/admin_match/');
						
						jQuery('.giveWinToPlayerContent').attr("src", adminMatchLink);
						
						jQuery('.giveWinToPlayerContent').on('load', () => {

							var iframe = jQuery('.giveWinToPlayerContent').contents();
							var winVal = 1;
							
							jQuery.fn.checkBOx = function () {
								var boX = jQuery(iframe).find('td:contains("best_of")').parent().find('td').eq(1).find('input').eq(1).val();
								
								if (boX == 1) { winVal = 1; }
								else if (boX == 3) { winVal = 2; }
								else if (boX == 5) { winVal = 3; }
								else if (boX == 7) { winVal = 4; }
								else { winVal = 1; }
							}
							jQuery(this).checkBOx();
							
							if (action == "close") {
								var state = jQuery(iframe).find('[name="status"]').val();
								if (state == "closed") {
									alert("Match is already in closed state!\nPlease open match and try to close it again.");
									return;
								}
								
								jQuery(iframe).find('[name="status"]').val('closed');
								jQuery(iframe).find('[name="defaultwin"]').val('none');
								jQuery(iframe).find('[name="debug"]').val('true');
								jQuery(iframe).find('[name="calculate"]').val('yes');
								
								if (winner == 1) {
									jQuery(iframe).find('table').find(':contains("round1team1")').eq(2).parent().find('td').eq(1).find('input').eq(1).val(winVal);
									jQuery(iframe).find('table').find(':contains("round1team2")').eq(2).parent().find('td').eq(1).find('input').eq(1).val('0');
								}
								else if (winner == 2) {
									jQuery(iframe).find('table').find(':contains("round1team1")').eq(2).parent().find('td').eq(1).find('input').eq(1).val('0');
									jQuery(iframe).find('table').find(':contains("round1team2")').eq(2).parent().find('td').eq(1).find('input').eq(1).val(winVal);
								}
								jQuery(iframe).find('table').find('td:contains("exception")').eq(1).parent().find('td').eq(1).find('select').eq(0).val('0');
								jQuery(iframe).find('input[type="checkbox"]').prop('checked', true);
								jQuery(iframe).find('input[type="checkbox"]#isDefWin').prop('checked', false);
							}
							else if (action == "open") {
								jQuery(iframe).find('[name="active"]').val('yes');
								jQuery(iframe).find('[name="status"]').val('open');
								jQuery(iframe).find('[name="defaultwin"]').val('none');
								
								jQuery(iframe).find('table').find('td:contains("exception")').eq(1).parent().find('td').eq(1).find('select').eq(0).val('0');
								jQuery(iframe).find('table').find(':contains("round1team1")').eq(2).parent().find('td').eq(1).find('input').eq(1).val('');
								jQuery(iframe).find('table').find(':contains("round1team2")').eq(2).parent().find('td').eq(1).find('input').eq(1).val('');
							}
							
							setTimeout(function(){
								jQuery(iframe).find('form').eq(0).submit();
								setTimeout(function(){
									if(/(\?killcache\=true)/.test(window.location)) {
										location.reload();
									}
									else {
										window.location.href = window.location.href + "?killcache=true";
									}
								}, 400);
							}, 200);
						});
					}
				}
			});
		}
		
		
	}
/*	
	if(/(admin_match\/[0-9]+)/.test(window.location) && !/(playerunknownsbattlegrounds)/.test(window.location)) {
		jQuery('table').find('tr').eq(1).append('<td> <a href="#" class="giveOne">&raquo; give win to contestant 1</a></td>');
		jQuery('table').find('tr').eq(2).append('<td> <a href="#" class="giveTwo">&raquo; give win to contestant 2</a></td>');
		
		var boX = 1;
		var winVal = 1;
		
		jQuery.fn.checkBOx = function () {
			boX = jQuery('td:contains("best_of")').parent().find('td').eq(1).find('input').eq(1).val();
			
			if (boX == 1) { winVal = 1; }
			else if (boX == 3) { winVal = 2; }
			else if (boX == 5) { winVal = 3; }
			else if (boX == 7) { winVal = 4; }
			else { winVal = 2; }
		}
		
		jQuery(document).on('click', '.giveOne', function(e) {
			e.preventDefault();
			jQuery(this).checkBOx();
			//if (confirm("Do you want to give win to contestant 1?")) {
				jQuery('[name="status"]').val('closed');
				jQuery('[name="calculate"]').val('yes');
				jQuery('[name="defaultwin"]').val('none');
				jQuery('table').find(':contains("round1team1")').eq(2).parent().find('td').eq(1).find('input').eq(1).val(winVal);
				jQuery('table').find(':contains("round1team2")').eq(2).parent().find('td').eq(1).find('input').eq(1).val('0');
				jQuery('table').find('td:contains("exception")').eq(1).parent().find('td').eq(1).find('select').eq(0).val('0');
				jQuery('input[type="checkbox"]').prop('checked', true);
				//jQuery('form').eq(0).submit();
			//}
			return false;
		});
		
		jQuery(document).on('click', '.giveTwo', function(e) {
			e.preventDefault();
			jQuery(this).checkBOx();
			//if (confirm("Do you want to give win to contestant 2?")) {
				jQuery('[name="status"]').val('closed');
				jQuery('[name="calculate"]').val('yes');
				jQuery('[name="defaultwin"]').val('none');
				jQuery('table').find(':contains("round1team1")').eq(2).parent().find('td').eq(1).find('input').eq(1).val('0');
				jQuery('table').find(':contains("round1team2")').eq(2).parent().find('td').eq(1).find('input').eq(1).val(winVal);
				jQuery('table').find('td:contains("exception")').eq(1).parent().find('td').eq(1).find('select').eq(0).val('0');
				jQuery('input[type="checkbox"]').prop('checked', true);
				//jQuery('form').eq(0).submit();
			//}
			return false;
		});
		
	}
*/	
	if(/(admin_leaguewizard\/6)/.test(window.location)) {
		jQuery('[name="ttmStartDate"]').attr('id', 'ttmStartDate');
		jQuery('[name="ttmStartDate"]').after('<img id="trigger_id_ttmStartDate" style="cursor: pointer; vertical-align: middle" src="https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/date.png" alt="Date" />');
		
		var st0 = '<link type="text/css" rel="stylesheet" href="/min/?b=gfx_static/skins/v2008_base&amp;f=css/crud.css,js/calendar/stable/css/steel/steel.css,js/calendar/stable/css/border-radius.css,js/calendar/stable/css/jscal2.css,js/calendar/stable/css/reduce-spacing.css" media="all" />';
		var st1 = '<style type="text/css">table.DynarchCalendar-titleCont{width:100%}.DynarchCalendar-title{width:100px;margin:0 auto}.DynarchCalendar-prevMonth div{background-image:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/stable/css/img/nav-left.gif)}.DynarchCalendar-nextMonth div{background-image:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/stable/css/img/nav-right.gif)}.DynarchCalendar-prevYear div{background-image:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/stable/css/img/nav-left-x2.gif)}.DynarchCalendar-nextYear div{background-image:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/stable/css/img/nav-right-x2.gif)}.DynarchCalendar-time-down{background:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/stable/css/img/time-down.png) 50% 50% no-repeat;width:11px;height:8px;opacity:.5}.DynarchCalendar-time-up{background:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/stable/css/img/time-up.png) 50% 50% no-repeat}.DynarchCalendar-hover-title div{background-image:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/stable/css/img/drop-down.gif);background-repeat:no-repeat;background-position:100% 50%}.DynarchCalendar-pressed-title div{background-image:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/stable/css/img/drop-up.gif);background-repeat:no-repeat;background-position:100% 50%}.DynarchCalendar-topBar{background:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/JSCal2-1.9/css/steel/brushed-steel.jpg) 50% 0 no-repeat}.DynarchCalendar-bottomBar{background:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/JSCal2-1.9/css/steel/brushed-steel.jpg) 50% 50% no-repeat}.DynarchCalendar-hover-bottomBar-today,.DynarchCalendar-hover-navBtn,.DynarchCalendar-hover-title,.DynarchCalendar-menu table td div.DynarchCalendar-hover-navBtn{background:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/JSCal2-1.9/css/steel/coolbg.png) 0 50% repeat-x #dde}.DynarchCalendar-menu table td div.DynarchCalendar-pressed-navBtn,.DynarchCalendar-pressed-bottomBar-today,.DynarchCalendar-pressed-navBtn,.DynarchCalendar-pressed-title{background:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/JSCal2-1.9/css/steel/coolbg.png) 0 50% repeat-x #445}.DynarchCalendar-focused .DynarchCalendar-hover-week,.DynarchCalendar-hover-week{background:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/JSCal2-1.9/css/steel/coolbg.png) 0 50% repeat-x #ddd}.DynarchCalendar{background:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/JSCal2-1.9/css/steel/steel.jpg) 50% 30px no-repeat}.DynarchCalendar-day-selected{background-image:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/JSCal2-1.9/css/steel/coolbg.png)}.DynarchCalendar-focused .DynarchCalendar-body{background:url(https://cdn-eslgaming.akamaized.net/play/eslstatic/skins/v2008_base/js/calendar/JSCal2-1.9/css/shadow-b.png) repeat-x}</style>';
		var sc0 = '/min/?b=gfx_static/skins/v2008_base&f=js/calendar/stable/js/jscal2.js,js/calendar/stable/js/lang/en.js';
		var sc1 = 'function jsCalenderWidgetSetup(element, datetime, showtime) {document.getElementById("trigger_id_"+element).disabled = false;Calendar.setup({inputField: element,dateFormat: datetime,trigger: "trigger_id_"+element,showTime: showtime,onBlur: function () {var time = this.time.toString(),idx = time.length - 2,hours = parseInt(time.substring(0, idx), 10),minutes = parseInt(time.substr(idx, 2), 10),el;if (typeof jQuery !== "undefined") {el = jQuery("#"+element);this.date.setHours(hours);this.date.setMinutes(minutes);el.val(Calendar.printDate(this.date, datetime));el.trigger("change");}}});}';
		var sc2 = 'jsCalenderWidgetSetup("ttmStartDate", "%y-%d-%m %H:%M", true);';
		
		jQuery('head').append(st0);
		jQuery('[name="ttmStartDate"]').after(st1);
		jQuery('[name="ttmStartDate"]').after('<script src="' + sc0 + '"></script>');
		jQuery('[name="ttmStartDate"]').after('<script>' + sc1 + '</script>');
		jQuery('[name="ttmStartDate"]').after('<script>' + sc2 + '</script>');
	}
	
	// Possibility to filter admin applications by flag
	if(/(admin_application\/showall)/.test(window.location)) {
		if (!jQuery('.admin_application_filter').length) {
			jQuery('div.esl-content').find('div').eq(0).append('<div class="admin_application_filter" style=""><small>Filter by flag:</small> <input type="text" class="admin_application_filter_input" size="1" placeholder="pl"><button type="text" class="filter_go">GO</button>&nbsp;<button type="text" class="filter_reset">Reset</button></div>');
		}
		
		jQuery.fn.filterApplications = function () {
			jQuery('.esl-content table').find('tr[bgcolor!="666666"]').each(function() {
				var x = "";
				var flag = "";
				x += jQuery(this).find('td').eq(1).find('img').attr('src');
				flag = jQuery('.admin_application_filter_input').val();
				
				if (x.indexOf( flag + '.gif' ) == -1) {
					jQuery(this).hide();
				} 
				else {
					jQuery(this).show();
				}
			});
		}
		
		jQuery.fn.filterApplicationsReset = function () {
			jQuery('.esl-content table').find('tr').each(function() {
				jQuery('.admin_application_filter_input').val('');
				jQuery(this).show();
			});
		}
		
		jQuery(document).on('click', '.filter_go', function() {
			jQuery(this).filterApplications();
		});
		jQuery(document).on('keydown', '.admin_application_filter_input', function(e) {
			if (e.which == 13) {
				jQuery(this).filterApplications();
				e.preventDefault();
			}
		});
		
		jQuery(document).on('click', '.filter_reset', function() {
			jQuery(this).filterApplicationsReset();
		});
	}
	
	//highlight failed LJ checks in team admin view 
	if(/(team\/members\/[0-9]+\/\?adminview\=1\&ljid=)/.test(window.location)) {
		jQuery('img[src*="tms_warning_small"]').parent().parent().parent().css('background-color', '#ffcfcf');
		
		if(/(tankionline)/.test(window.location)) {
			jQuery('.esl-content > div:nth-child(3) > table > tbody > tr').each(function(e) {
				if (e > 1) {
					var that = jQuery(this);
					var temp = jQuery(this).find('> td').eq(4).clone(true);
					jQuery(temp).find('a').remove();
					jQuery(temp).find('span').remove();
					var nickname = jQuery(temp).text().replace('Tanki Online Nickname (Brigadier - Legend):', '').trim();

					try {
						getJSON('https://query.yahooapis.com/v1/public/yql?q=select%20*%20FROM%20json%20where%20url%3D%27https://ratings.tankionline.com/get_stat/profile/?user='+nickname+'%27&format=json', function(err, data) {
							if (err !== null) {
								console.log('Something went wrong: ' + err);
							} 
							else {
								var rankID = data.query.results.json.response.rank;
								jQuery(that).find('> td').eq(4).append('<span title="Player rank in Tanki Online">['+rankID+']</span>');
							}
						});
					}
					catch (e) {}
				}
			});
		}
	}
	
	if(/(\/admin_ffa_manager\/$)/.test(window.location) || /(\/admin_ffa_manager$)/.test(window.location)) {
		try {
			
			jQuery.fn.editRound = function(roundToEdit) {
				var matchTime = jQuery('tr.ffa__round[data-round-index="'+roundToEdit+'"]').find('.ffa__table-cell:nth-child(2) span').text().trim();
				matchTime = matchTime.split('+')[0];
				var matchSeed = jQuery('tr.ffa__round[data-round-index="'+roundToEdit+'"]').find('.ffa__table-cell:nth-child(3) span').text().trim();
				var matchWinnerAmount = jQuery('tr.ffa__round[data-round-index="'+roundToEdit+'"]').find('.ffa__table-cell:nth-child(4) span').text().trim();
				var matchMatchesAmount = jQuery('tr.ffa__round[data-round-index="'+roundToEdit+'"]').find('.ffa__table-cell:nth-child(5) span').text().trim();
				var matchGroupsAmount = jQuery('tr.ffa__round[data-round-index="'+roundToEdit+'"]').find('.ffa__table-cell:nth-child(6) span').text().trim();
				
				jQuery('tr[data-round-index="'+roundToEdit+'"]').css('background-color','#ffe8cc');
				
				var html = '<tr style="background-color:#b8f9c3;" class="ffa__round" data-round-index="'+roundToEdit+'"><td>'+roundToEdit+'</td><td class="ffa__begin"><input type="text" name="begin['+roundToEdit+']" id="begin['+roundToEdit+']" value="'+matchTime+'"></td><td><select name="seeding['+roundToEdit+']" id="seeding['+roundToEdit+']" value="ffa_round_robin"><option value="ffa_round_robin">Round Robin</option><option value="ffa_round_robin_snake">Round Robin Snake</option><option value="ffa_random">Random</option><option value="ffa_random_by_rank">Random by Rank</option><option value="ffa_random_by_rank_and_seed">Random by Rank and Seed</option></select></td><td><input type="number" name="winnerAmount['+roundToEdit+']" value="'+matchWinnerAmount+'" pattern="[1-9][0-9]*" class="ffa__number-input"></td><td><input type="number" name="matchesAmount['+roundToEdit+']" value="'+matchMatchesAmount+'" pattern="[1-9][0-9]*" class="ffa__number-input"></td><td><input type="number" name="groupsAmount['+roundToEdit+']" value="'+matchGroupsAmount+'" pattern="[1-9][0-9]*" class="ffa__number-input"></td><td></td></tr>';
					
				jQuery('tr[data-round-index="'+roundToEdit+'"]:first').after(html);
					
				html = '<tr data-round-index="'+roundToEdit+'" style="background-color:#b8f9c3;"><td colspan="2">GameIntegrationPubg</td><td colspan="5"><style>\
.pubg-settings__row { display: flex; margin-bottom: 5px; }\
.pubg-settings__label { flex: 2; } \
.pubg-settings__value { flex: 8; }\
</style>';
					
				for (var i=1; i<=matchMatchesAmount; i++) {
					html += '<div class="pubg-settings__row"><div class="pubg-settings__label">Match #'+i+':</div><div class="pubg-settings__value"><select name="pubg-settings-weather['+league_id+']['+roundToEdit+']['+i+']"><option value="sunny" selected="">Sunny</option><option value="sunny-clear">Sunny (Clear)</option><option value="sunset">Sunset</option><option value="rainy">Rainy</option><option value="foggy">Foggy</option></select><select name="pubg-settings-map['+league_id+']['+roundToEdit+']['+i+']"><option value="Erangel_Main" selected="">Erangel</option><option value="Desert_Main">Miramar</option><option value="Savage_Main">Sanhok</option></select></div></div>';
				}
				
				html += '</td></tr>';
				
				jQuery('tr[data-round-index="'+roundToEdit+'"]:last-child').after(html);
			}
			
			
			var league_id = jQuery('league-interaction').attr('league_id');
			// There are still ongoing rounds
			if (jQuery('#ffa-active-round').data('round-index') > 1) {
				var roundToEdit = parseInt(jQuery('#ffa-active-round').data('round-index'))-1;
				// If these is any round which has been started?
				if (roundToEdit > 0) {
					jQuery('.ffa__round[data-round-index="'+roundToEdit+'"]').find('.ffa__table-cell:first').append('<a href="#" class="editRound" data-edited="0" data-round-id="'+roundToEdit+'">&raquo; edit</a>');
				}
			}
			// All rounds started already - edit only last
			else if (!jQuery('#ffa-active-round').data('round-index')) {
				var roundToEdit = jQuery('tr[data-round-index]:last-child').data('round-index');
				if (roundToEdit > 0) {
					jQuery('.ffa__round[data-round-index="'+roundToEdit+'"]').find('.ffa__table-cell:first').append('<a href="#" class="editRound" data-edited="0" data-round-id="'+roundToEdit+'">&raquo; edit</a>');
				}
			}
			
			jQuery(document).on('click', '.editRound', function(e) {
				e.preventDefault();
				var isInEdit = parseInt(jQuery(this).data('edited'));
				if (isInEdit === 0) {
					var roundX = jQuery(this).data('round-id');
					jQuery(this).editRound(roundX);
					jQuery(this).data('edited', '1');
				}
			});
		}
		catch (e) {
			console.log('[Error: g4da3] ' + e.message);
		}
	}
	
	// Helper for entering results in FFA Manager
	if(/(\/admin_ffa_manager\/result\/)/.test(window.location)) {
		
		//jQuery('.ffa-result__ranks').change(function(){
		//jQuery(document).on('change', '.ffa-result__ranks', function(e) { 
		
		jQuery('.ffa-result-navigation').append('<a href="" class="highlighunknown">&nbsp;&nbsp;&raquo; Highlight unknown values</a>');
		
		jQuery(document).on('click', ".highlighunknown", function(e) {
			e.preventDefault();
			
			jQuery('.c-ffa-members__player__select').each(function() {
				var id = jQuery(this).val();
				if(id == "-1" || id == "-2" || id == "-3" || id == "-4") {
					jQuery(this).parent().css('background', '#f99');
				}
			});
		});
		
		if (FFA_Manager_Tab_helper == 1) {
			jQuery(document).on('keydown', 'input[placeholder="kills"]', function(e) { 
				var keyCode = e.keyCode || e.which; 

				if (keyCode == 9) {
					e.preventDefault();
					
					var ti = jQuery(':focus').attr('tabindex');
					
					jQuery('input[placeholder="kills"]').eq(ti).focus().select();

					setTimeout(function(){
						var x=1;
						jQuery('input[placeholder="kills"]').each(function(){
							jQuery(this).attr('tabindex', x++);
						});
					
						jQuery('input[placeholder="kills"]').eq(ti).focus().select();
					}, 300);
				} 
			});
		}
	}
	
	// Helper for counting points per kill
	if(/(\/admin_ffa_manager\/scores)/.test(window.location)) {
		if (jQuery('[name="config[kills][1]"]').length >= 1) {
			jQuery('[name="config[kills][1]"]').parent().after('<td><a href="" class="copy_kill_points">&raquo; calc it down</a></td>');
			
			jQuery(document).on('click', '.copy_kill_points', function(e) {
				e.preventDefault();
				
				try {
					var initial_points = parseInt(jQuery('[name="config[kills][1]"]').val());
					var points = 0;
					if (!isNaN(initial_points)) {
						jQuery('[name^="config[kills]"]').each(function(){
							points += initial_points;
							jQuery(this).val(points);
						});
					}
					else {
						alert('Wrong value...');
					}
				}
				catch(e) {
					console.log();
				}
			});
		}
	}
	
	// if: /leagueoflegends/eu-nordic-east/lol/open/5on5-play4fun-41-poland/rankings
	if (loc[loc.length-1] != '/') {
		var loc_splited = loc.split('/');
		var temp = loc_splited[loc_splited.length-1];
		
		if (parseInt(temp)) {
			page = loc_splited[loc_splited.length-2];
		} else {
			page = loc_splited[loc_splited.length-1];
		}
	// if: /leagueoflegends/eu-nordic-east/lol/open/5on5-play4fun-41-poland/rankings/
	// /playerunknownsbattlegrounds/asia/pubgm/challenger/mobile-open/cup-4/match/36971696/
	} else {
		var loc_splited = loc.split('/');
		var temp = loc_splited[loc_splited.length-2];
		
		if (parseInt(temp)) {
			page = loc_splited[loc_splited.length-3];
		} else {
			page = loc_splited[loc_splited.length-2];
		}
	}
	
	if(/(playerunknownsbattlegrounds)/.test(window.location) && /(\/match\/[0-9])/.test(window.location)) {
		page = 'match';
		page_game = 'pubg';
	}
	
	if (page == 'rankings') {
		setTimeout(function() {
			var d = new Date();
			
			var matches = {};
			
			var cupLinkSplited = window.location.pathname.split('/');
			var cupName = cupLinkSplited[cupLinkSplited.indexOf(page)-2] + '__' + cupLinkSplited[cupLinkSplited.indexOf(page)-1];
			
			try {
				var dateSaved = localStorage['date'];
				var dateNow = d.getFullYear() + '.' + (d.getMonth()+1) + '.' + d.getDate();
				
				if (dateSaved == dateNow) {
					matches = JSON.parse(localStorage['cupParticipants']);
				}
			} catch(e) {
				matches = {};
			}
			
			matches[cupName] = [];
			
			if (AMBracketLink == 1) {
				//jQuery('.inner-status').css('left', '36px').css('width', '50px');
			}
			
			jQuery('.inner-status a').each(function() {
				var match_link = jQuery(this).attr('href');
				
				if (match_link) {
					var link_splited = match_link.split('/');
					matches[cupName].push(parseInt(link_splited[link_splited.length-2]));
					
					if (AMBracketLink == 1) {
						//jQuery(this).css('display', 'inline-block');
						//jQuery(this).after(' | <a href="'+match_link.replace('/match/', '/admin_match/')+'" style="display:inline-block;">AM</a>')
					}
				}
			});
			
			localStorage['cupParticipants'] = JSON.stringify(matches);
			localStorage['date'] = d.getFullYear() + '.' + (d.getMonth()+1) + '.' + d.getDate();
			
			// add seed to every place on bracket
			var t = {};
			jQuery('#tree-area-1 .round[number="1"]').find('.player').each(function() {
				var id = jQuery(this).attr('player');
				var seed = jQuery(this).parent().find('.seed').text();
				t[id] = seed;
			});
			jQuery('#tree-area-1 .round[number!="1"]').find('.player').each(function() {
				var id = jQuery(this).attr('player');
				jQuery(this).parent().prepend('<span class="seed">'+t[id]+'</span>');
			});
			jQuery('#tree-area-2 .round').find('.player').each(function() {
				var id = jQuery(this).attr('player');
				jQuery(this).parent().find('.seed').text(t[id]);
			});
			
			//
			var matchbracket = {};
			var leagueId = jQuery('league-header').attr('[league-id]');

				jQuery.get('/api/leagues/'+leagueId+'/results', function(data) {
					jQuery.each(data, function(k, e) {
						var matchid = e.id;
						
						var d = new Date(e.beginAt);
						var time = d.getFullYear() + 
						'.' + ('0' + (d.getMonth()+1)).slice(-2) + 
						'.' + ('0' + d.getDate()).slice(-2) + 
						' ' + ('0' + d.getHours()).slice(-2) + 
						':' + ('0' + d.getMinutes()).slice(-2);
						
						var round = jQuery('div.round').find('a[href*="/match/'+matchid+'"]').parent().parent().parent().parent().parent();
						
						if (jQuery(round).find('.round_time').length == 0) {
							jQuery(round).prepend('<div style="text-align:center;" class="round_time">' + time + '</div>');
						}
						
						jQuery('div.round').each(function(){
							var all_matches = jQuery(this).find('.inner-status').length;
							var closed_matches = jQuery(this).find('.match-status-closed').length;
							var removed_matches = jQuery(this).find('.match-status-').length;
							
							if (all_matches == (closed_matches+removed_matches)) {
								jQuery(this).find('.round_time').css('color','#00aa00');
							}
						});
						
					});
				});
		}, 500);
	}
	if (page == 'admin_listmatches') {
		var d = new Date();
		var matches = {};
		var cups = {};
		var day = "";
		var cupCount = 0;
		
		jQuery.fn.cupOn = function (cup, onoff) {
			var field = jQuery('.cup[data-cupname="' + cup + '"]');
			if (onoff == 1) {
				jQuery(field).html('<span class="cupon">' + cup + ' - ON</span>');
				jQuery('.' + cup ).show();
			} 
			else {
				jQuery(field).html('<span class="cupoff">' + cup + ' - OFF</span>');
				jQuery('.' + cup ).hide();
			}
		}
		
		jQuery(document).on('click', '.cup', function() {
			var isOn = jQuery(this).text().indexOf(' - ON');
			var cupName = jQuery(this).data('cupname');
			
			if (isOn > -1) {
				jQuery(this).cupOn(cupName, 0);
				cups[cupName] = 0;
			}
			else {
				jQuery(this).cupOn(cupName, 1);
				cups[cupName] = 1;
			}
			localStorage['cups'] = JSON.stringify(cups);
		});
		
		try {
			matches = JSON.parse(localStorage['cupParticipants']);
			day = localStorage['date'];
			
			for (var cupName in matches) {
				cupCount++;
			}
		} 
		catch(e) {
			localStorage['cupParticipants'] = JSON.stringify({});
			matches = {};
			date = "";
		}
		
		var day_now = d.getFullYear() + '.' + (d.getMonth()+1) + '.' + d.getDate();
		
		if (cupCount > 0 && day == day_now) {
			
			try {
				cups = JSON.parse(localStorage['cups']);
			} catch(e) {
				for (var cupName in matches) {
					cups[cupName] = 1;
				}
				cups['others'] = 0;
				
				localStorage['cups'] = JSON.stringify(cups);
			}
			
			for (var cupName in matches) {
				if (cups[cupName] == 0) {
					jQuery('table').before('<span class="cup" data-cupname="' + cupName + '"><span class="cupoff">' + cupName + ' - OFF</span></span><br />');
				}
				else {
					jQuery('table').before('<span class="cup" data-cupname="' + cupName + '"><span class="cupon">' + cupName + ' - ON</span></span><br />');
				}
			}
			
			if (cups['others'] == 0) {
				jQuery('table').before('<span class="cup" data-cupname="others"><span class="cupoff">others - OFF</span></span><br />');
			} 
			else {
				jQuery('table').before('<span class="cup" data-cupname="others"><span class="cupon">others - ON</span></span><br />');
			}
			
			window.setTimeout(function(){
				jQuery('.esl-content table').eq(0).find('tr').each(function(e, callb) {
					if (e > 1 && jQuery(this).find('td').length == 10) {
						try {
							var match_id = parseInt(jQuery(this).find('td').eq(0).find('a').text());
							
							for (var tmpMatches in matches) {
								if (match_id > 0 && matches[tmpMatches].indexOf(match_id) != -1) {
									jQuery(callb).addClass(tmpMatches);
									jQuery(callb).addClass('found');
									
									//add tournament name
									if (LMDisplayCupName == 1) {
										jQuery(callb).find('td').eq(1).append('<br><small class="TextSP">' + tmpMatches + '</small>');
									}
									
									if (cups[tmpMatches] == 0) {
										jQuery(callb).hide();
									}
									break;
								}
							}
							if (!jQuery(callb).hasClass('found')) {
								jQuery(callb).addClass('others');
								if (cups['others'] == 0) {
									jQuery(callb).hide();
								}
							}
							
							//bold comments
							var tmp_comment = parseInt(jQuery(callb).find('td').eq(9).text());
							if (tmp_comment > 0) {
								jQuery(callb).find('td').eq(9).html('<span style="color:#ff0;font-weight:bold;background-color:#000;">'+tmp_comment+'</span>');
							}
							
							//shorten link to league
							if (LMLinkCut == 1) {
								var tmp_link_text = jQuery(callb).find('td').eq(6).find('a').text();
								var tmp_link_text_splitted = tmp_link_text.split('/');
								jQuery(callb).find('td').eq(6).find('a').text('/' + tmp_link_text_splitted.splice(LMLinkCutStart, LMLinkCutLength).join('/') + '/');
							}
						}
						catch (e) {
							console.log("> " + e.toString());
						}
					}
				});
				
			}, 1000);
		}
	}
	if (page == 'match') {
		try {
			if (page_game == 'pubg') {
				if (MatchAutoLoadChat == 1) {
					var chatlog_link = document.location.href.replace('match','match/chatlog');
					
					jQuery(document).on('click', '.reload_chatlog', function(e) {
						e.preventDefault();
						jQuery(this).load_matchlogs_ffa(chatlog_link);
					});
					
					jQuery(document).on('click', '.toggleChat', function(e) {
						e.preventDefault();
						if (jQuery(this).text() == "[-]") {
							jQuery(this).text("[+]");
							jQuery('.chatHistory').hide();
						}
						else {
							jQuery(this).text("[-]");
							jQuery('.chatHistory').show();
						}
					});
					
					/*
					 * Auto Load Chatlog
					 */
					jQuery.fn.load_matchlogs_ffa = function(data_link) {
						jQuery('.chatlog_reloading').text('Loading...');
						
						jQuery.get(data_link, function(data) {
							jQuery('.chatlog_history').remove();
							var d = new Date();
							var dateNow = d.getFullYear() + 
								'.' + ('0' + (d.getMonth()+1)).slice(-2) + 
								'.' + ('0' + (d.getMonth()+1)).slice(-2) + 
								' ' + ('0' + d.getHours()).slice(-2) + 
								':' + ('0' + d.getMinutes()).slice(-2) + 
								':' + ('0' + d.getSeconds()).slice(-2);
							
							jQuery('.chatlog_reloading').text('Loaded: ' + dateNow);
							var content = '<table> ' + jQuery(data).find('.esl-content > table').html() + '</table>';
							jQuery('.chatHistory').html('<div class="chatlog_history">'+content+'</div>');
						});
					}
					
					jQuery('ffa-match section:nth-child(2)').before('<div class="c-card c-match-information chatLogDiv"><div class="header"><div class="toggleChat">[-]</div><h2 class="c-card__title c-match-information__title">Chatlog history <small class="adminsOnly">(For admins only)</small></h2><div class="div_reload" style=""><small class="chatlog_reloading"></small>&nbsp;<a class="reload_chatlog" href="#">&raquo; Reload chatlog</a></div></div><div class="chatHistory"></div></div>');
					
					jQuery(this).load_matchlogs_ffa(chatlog_link);
				}
				
				var matchLink = document.location.href;
				
				var adminMatchLink = matchLink.replace('/match/', '/admin_match/');
				var adminEnterResultsLink = matchLink.replace('/match/', '/admin_ffa_manager/result/');
				
				jQuery('ffa-match-information-pubg').find('.c-match-information__footer').append('<a href="'+adminMatchLink+'" class="adminLinkFFA">&raquo; Admin match</a> <a href="'+adminEnterResultsLink+'" class="adminLinkFFA">&raquo; Enter results</a>');
			}
			else {
				var content_1_splited = jQuery('a[href*="/admin_exceptions/"]').eq(1).attr('href').split('/');
				var content_2_splited = jQuery('a[href*="/admin_exceptions/"]').eq(2).attr('href').split('/');
				
				var content_1_id = parseInt(content_1_splited[content_1_splited.length-2]);
				var content_2_id = parseInt(content_2_splited[content_2_splited.length-2]);
				
				var matchLink = window.location.pathname.split('/');
				
				if (content_1_id > 0) {
					localStorage['lastMatch_' + content_1_id] = parseInt(matchLink[matchLink.length-2]);
				}
				if (content_2_id > 0) {
					localStorage['lastMatch_' + content_2_id] = parseInt(matchLink[matchLink.length-2]);
				}
				
				/*
				 * Auto Load Chatlog and Logfile
				 */
				jQuery.fn.load_matchlogs = function(data_link, class_data) {
					jQuery('.' + class_data + '_reloading').text('Loading...');
					
					jQuery.get(data_link, function(data) {
						jQuery('.' + class_data + '_history').remove();
						var d = new Date();
						var dateNow = d.getFullYear() + 
							'.' + ('0' + (d.getMonth()+1)).slice(-2) + 
							'.' + ('0' + (d.getMonth()+1)).slice(-2) + 
							' ' + ('0' + d.getHours()).slice(-2) + 
							':' + ('0' + d.getMinutes()).slice(-2) + 
							':' + ('0' + d.getSeconds()).slice(-2);
						
						jQuery('.' + class_data + '_reloading').text('Loaded: ' + dateNow);
						var content = '<table ' + (class_data == 'logfile' ? 'cellpadding="2" cellspacing="1" width="100%' : '') + '">' + jQuery(data).find('.esl-content table').eq(0).html() + '</table>';
						jQuery('.' + class_data + '_bofore').after('<tr bgcolor="#E3E0DD" class="' + class_data + '_history"><td colspan="3" style="padding-bottom:5px;">'+content+'</td></tr>');
					});
				}
				
				if (MatchAutoLoadChat == 1) {
					var chatlog_link = jQuery('a[href*="/match/chatlog/"]').eq(0).attr('href');
					
					jQuery(document).on('click', '.reload_chatlog', function(e) {
						e.preventDefault();
						jQuery(this).load_matchlogs(chatlog_link, 'chatlog');
					});
					
					jQuery('table > tbody:first').append('<tr bgcolor="#CCCCCC"><td colspan="3" align="center" class="WindowHeader">Chatlog history</td></tr>');
					jQuery('table > tbody:first').append('<tr bgcolor="#E3E0DD" class="chatlog_bofore"><td colspan="3" align="right"><small class="TextP chatlog_reloading"></small>&nbsp;<a class="reload_chatlog" href="#">&raquo; Reload chatlog</a></td></tr>');
						
					jQuery(this).load_matchlogs(chatlog_link, 'chatlog');
				}

				if (MatchAutoLoadLog == 1) {
					var logfile_link = jQuery('a[href*="/match/log/"]').eq(0).attr('href');
					
					jQuery(document).on('click', '.reload_logfile', function(e) {
						e.preventDefault();
						jQuery(this).load_matchlogs(logfile_link, 'logfile');
					});
					
					jQuery('table > tbody:first').append('<tr bgcolor="#CCCCCC"><td colspan="3" align="center" class="WindowHeader">Logfile history</td></tr>');
					jQuery('table > tbody:first').append('<tr bgcolor="#E3E0DD" class="logfile_bofore"><td colspan="3" align="right"><small class="TextP logfile_reloading"></small>&nbsp;<a class="reload_logfile" href="#">&raquo; Reload logfile</a></td></tr>');
					
					jQuery(this).load_matchlogs(logfile_link, 'logfile');
				}
				
				/*
				 * Add link to match protest
				 */
				//jQuery('.esl-content > div.TextS').append('<span class="arrowlink"><a href="/match/protest/'+parseInt(matchLink[matchLink.length-2])+'/" target="_parent">Protest</a></span>')
				
				/*
				 * Get players gameaccounts for League of Legends
				 */
				if (/(leagueoflegends)/.test(window.location) ) {
					jQuery('.esl-content > div.TextS').append('<span class="arrowlink"><a href="#" class="loadGameAccounts">Load gameaccounts</a></span>')
					
					
					jQuery(document).on('click', '.loadGameAccounts', function() {
						jQuery(this).loadGameAccounts();
					});
					
					jQuery.fn.loadGameAccounts = function () {
						jQuery('.lol_stats').find('a').each(function() {
							var gameaccount = jQuery(this).attr('title');
							jQuery(this).after('<br/><i>' + gameaccount + '</i>');
						});
					}
				}
			}
		}
		catch (e) {
			//console.log(e.message);
		}
	}
	
	if ((/\/warface\//.test(window.location) || /\/apexlegends\//.test(window.location)) && /admin_league_contestants/.test(window.location)) {
		
		let minpoints = 48;
		let maxpoints = 60;
		
		if (/\/apexlegends\//.test(window.location)) {
			minpoints = 40;
			maxpoints = 50;
		}
		
		if (jQuery('[id*="set-away-status"]').length > 0) {
			jQuery('.esl-content').find('div').eq(0).append('<a href="" class="setPlayersAway"><small>&raquo; Set players away</small></a>&nbsp;|&nbsp;');
			jQuery('.esl-content').find('div').eq(0).append('<a href="" class="getRankAndSort"><small>&raquo; Get rank points and sort table</small></a>&nbsp;|&nbsp;');
			
			jQuery(document).on('click', '.setPlayersAway', function(e) {
				e.preventDefault();
				if (confirm("Do you want to set all players who have less than "+minpoints+" points away?")) {
					jQuery(this).setPlayersAway(true);
				}
			});
			
			jQuery(document).on('click', '.getRankAndSort', function(e) {
				e.preventDefault();
				jQuery(this).setPlayersAway(false);
			});
		}
		
		
		jQuery.fn.setPlayersAway = function (setAway) {
			try {
				var leagueid = parseInt(jQuery('league-header').attr("[league-id]"));
				
				var pdata = [];
				
				var awayAmount = 0;
				
				getJSON('https://api.eslgaming.com/play/v1/leagues/'+leagueid+'/ranking?limit=3000&offset=0', function(err, data) {
					if (err !== null) {
						console.log('Something went wrong: ' + err);
					}
					else {
						jQuery(data.ranking).each(function(ee) {
							if(jQuery("#set-away-status-" + data.ranking[ee].id).length > 0) {
								if (jQuery("#set-away-status-" + data.ranking[ee].id).parent().parent().find('.RankPoints').length == 0) {
									jQuery("#set-away-status-" + data.ranking[ee].id).parent().after('<td class="RankPoints">'+data.ranking[ee].points[0]+'</td>');
								}
								else {
									jQuery("#set-away-status-" + data.ranking[ee].id).parent().parent().find('.RankPoints').eq(0).text(data.ranking[ee].points[0]);
								}
								
								if (parseInt(data.ranking[ee].points[0]) < minpoints) {
									jQuery("#set-away-status-" + data.ranking[ee].id).parent().css('background-color', '#D6B4B4');
									
									if (setAway == true) {
										if (!jQuery("#set-away-status-" + data.ranking[ee].id).find('input').eq(0).attr('checked')) {
											AdminLeague.setAwayStatus(data.ranking[ee].id, true);
											awayAmount++;
											//jQuery("#set-away-status-" + data.ranking[ee].id).find('input').eq(0).click();
											console.log("upsss");
										}
									}
								}
								else if (parseInt(data.ranking[ee].points[0]) >= minpoints && parseInt(data.ranking[ee].points[0]) < maxpoints) {
									jQuery("#set-away-status-" + data.ranking[ee].id).parent().css('background-color', '#ffff09');
								}
								else {
									jQuery("#set-away-status-" + data.ranking[ee].id).parent().css('background-color', '#BBD6B4');
								}
							}
							
						});
						
						var numNotAway = jQuery('[id*="set-away-status"]').parent().parent().parent().find('input:not(:checked)').length;
						
						if (setAway == true) {
							alert("After all we found and set "+awayAmount+" players to AWAY status... Left "+numNotAway+" players...\n\nENJOY!");
						}
						
						var tabl = jQuery('[id*="set-away-status"]').parent().parent().parent().parent();

						tabl.find('td').filter(function(){
							return jQuery(this).index() === 4;
						}).sortElements(function(a, b){
							return parseInt(jQuery.text([a])) > parseInt(jQuery.text([b])) ? -1 : 1;
						}, function(){
							return this.parentNode;
						});
						
					}
				});
			}
			catch (e) {
				console.log("[f3fa4k] Something went wrong... Report that to yetj");
			}
		}
	}
	
	if (/(support|protest)\/([0-9]+)/.test(window.location)) {
		//jQuery('textarea[name="body"]').after('<div class="answers" style="display:inline-block"></div>');
		
		var basic_text = jQuery('[name="body"]').val();
		var txt = "example text";
		jQuery(this).checkFilled();
		
		jQuery(document).on('click', '.actionInsert', function() {
			var optionId = jQuery(this).data('id');
			txt = unescape(ParsedTickets[optionId][1]);
			
			jQuery(this).adminComment(0, basic_text.replace("\n\n\n", "\n\n" + txt + "\n") );
			
			return false;
		});
		
		jQuery('[name="body"]').after('<div class="ticketAnswers" style="text-align: left;display: inline-block;"></div>');
		
		setTimeout(function() {
			for (var Ticket in ParsedTickets) {
				jQuery('.ticketAnswers').append('<a href="#" class="actionInsert" data-id="'+Ticket+'">&raquo; '+unescape(ParsedTickets[Ticket][0])+'</a><br/>');
			}
		}, 1000);
		
		// predefined tickets move
		jQuery(document).on('click', '.ticketMenuToggle', function() {
			jQuery('.TicketMenuContent').toggle();
		});
		
		
		jQuery(document).on('click', '.ticketmove', function() {
			var optionId = jQuery(this).data('id');
			txt = unescape(ParsedTicketsMove[optionId][1]);
			jQuery('.TicketMenuContent').hide();
			
			if (txt.indexOf(':') == -1) {
				jQuery('input[name="directtosquadid"]').val(txt);
				jQuery('input[name="directtoadmin"]').val('');
			}
			else {
				jQuery('input[name="directtoadmin"]').val(txt);
				jQuery('input[name="directtosquadid"]').val('');
			}
		});
		
		setTimeout(function() {
			jQuery('input[name="directtoadmin"]').parent().parent().append('<td><div class="TicketMenu"><span class="ticketMenuToggle">&raquo; Open move menu</span><div class="TicketMenuContent"></div></div></td>');
			
			for (var TicketMove in ParsedTicketsMove) {
				jQuery('.TicketMenuContent').append('<span class="ticketmove" data-id="'+TicketMove+'">&raquo; '+unescape(ParsedTicketsMove[TicketMove][0])+'</span>');
			}
		}, 500);
		
		
	}
	if (page == 'admin_contestants') {
		
		setTimeout(function() {
			
			if (Object.keys(ParsedSlugs).length > 0) {
				
				jQuery('form:first input:last').after('<br><br><input type="button" id="seed_from_slug_button" name="button" value="Seed from slug script">&nbsp;&nbsp;<select id="seed_from_slug_select"><option></option></select><label><input type="checkbox" id="special_seeding"> Special seeding option*</label><br/><span class="TextSP">* - Special seeding option to combine manual seeds and a Go4 ranking. In popup just type amount of seeds that were done manually and press enter.</span>');
				
				for(var Slug in ParsedSlugs) {
					jQuery('#seed_from_slug_select').append('<option value="'+unescape(ParsedSlugs[Slug][1])+'">'+unescape(ParsedSlugs[Slug][0])+'</option>');
				}
				
				jQuery(document).on('click', '#seed_from_slug_button', function(e) {
					e.preventDefault();
					
					var slug_id = jQuery( "#seed_from_slug_select option:selected" ).val();
					
					if (slug_id) {
						if (jQuery('#special_seeding').prop('checked')) {
							
							try {
								var o = parseInt(prompt('Special seeding option to combine manual seeds and a Go4 ranking.\nPlease type amount of seeds that were done manually and press enter.', 0));
								
								var t,e=slug_id,n=new Array;var contestants_to_send=new Array;jQuery("form table:first tr").each(function(){var t=parseInt(jQuery(this).find("td").eq(2).text());o?parseInt(jQuery(this).find("td input:text").first().val())<1||isNaN(parseInt(jQuery(this).find("td input:text").first().val()))?isNaN(parseInt(t))||contestants_to_send.push(t):null:isNaN(parseInt(t))||contestants_to_send.push(t);}),jQuery.ajax({type:"POST",crossDomain:!0,data:{contestants:contestants_to_send.join(",")},url:"https://toolbox.tet.io/go4/"+e+"/seed",success:function(e){t=e;var r=0;jQuery("form table:first tr").each(function(){var e=parseInt(jQuery(this).find("td").eq(2).text()),a=t[e];!isNaN(a)&&a>0&&(n[r]=e,r++)}),n.sort(function(t,n){return e[n]-e[t]}),jQuery("form table:first tr").each(function(){var t=parseInt(jQuery(this).find("td").eq(2).text()),e=n.indexOf(t),r=jQuery(this).find("td input:text").first();o?parseInt(jQuery(r).val())<1||!jQuery(r).val()?jQuery(r).val(!isNaN(e)&&e>=0?o+e+1:0):null:jQuery(r).val(!isNaN(e)&&e>=0?e+1:0)})}});
							}
							catch (e) {
								alert('You have typed wrong value.');
							}
						}
						else {
							var t,e=slug_id,n=new Array;var contestants_to_send=new Array;jQuery("form table:first tr").each(function(){var t=parseInt(jQuery(this).find("td").eq(2).text());isNaN(parseInt(t))||contestants_to_send.push(t)}),jQuery.ajax({type:"POST",crossDomain:!0,data:{contestants:contestants_to_send.join(",")},url:"https://toolbox.tet.io/go4/"+e+"/seed",success:function(e){t=e;var r=0;jQuery("form table:first tr").each(function(){var e=parseInt(jQuery(this).find("td").eq(2).text()),a=t[e];!isNaN(a)&&a>0&&(n[r]=e,r++)}),n.sort(function(t,n){return e[n]-e[t]}),jQuery("form table:first tr").each(function(){var t=parseInt(jQuery(this).find("td").eq(2).text()),e=n.indexOf(t),r=jQuery(this).find("td input:text").first();jQuery(r).val(!isNaN(e)&&e>=0?e+1:0)})}});
						}
					}
					else {
						alert('You need to select slug from the list.');
					}
				});
			}
			
			// option to uncofirm all
			jQuery('td.TextS:contains("unconfirm")').parent().before('<tr bgcolor="#CCCCCC"><td colspan="5"></td><td align="center"><input type="checkbox" class="unconfirmAll"></td><td colspan="2"></td></tr>');
			
			jQuery(document).on('change', '.unconfirmAll', function() {
				jQuery('input[name*="unconfirm["').prop('checked', this.checked);
			});
			
		}, 500);
	}
	
	if (/\/admin_tickets\//.test(window.location)) {
		
		if (AdminTicketAutoReload == 1) {
			// notifications
			if (AdminTicketSoundNotification) {
				var savedSquads = [];
				var soundNotification = localStorage['soundNotification'];
				if ( soundNotification == null ) { savedSquads = []; }
				
				try {
					savedSquads = JSON.parse(soundNotification);
				}
				catch (e) {
					console.log('> Error: Unsuccessful parsing soundNotification...');
				}
				
				var squads = {};
				jQuery('.esl-content div.TitleM a[href*="squad="]').each(function() {
					var squad = jQuery(this).attr('href').match(/squad\=[0-9]+/gi)[0].replace("squad=","");
					if (squad > 0) {
						var checked = "";
						jQuery(this).parent().parent().attr("style", "position:relative;");
						if (savedSquads.indexOf(parseInt(squad, 10)) != -1) {
							checked = ' checked="checked"';
						}
						
						jQuery(this).parent().after('<span class="soundNotificationSpan"><label><input type="checkbox" data-squad="'+squad+'" class="soundNotificationBox"'+checked+'> sound notification</label></span>');
						squads[squad] = 0;
					}
				});
				jQuery('.esl-content a.TextS[href*="squad="]').each(function() {
					var squad = jQuery(this).attr('href').match(/squad\=[0-9]+/gi)[0].replace("squad=","");
					if (squad > 0) {
						squads[squad]++;
					}
				});
				
				jQuery(document).on('change', '.soundNotificationBox', function() {
					var squad = jQuery(this).data('squad');
					if (savedSquads.indexOf(parseInt(squad, 10)) != -1) {
						savedSquads.splice(savedSquads.indexOf(parseInt(squad, 10)),1);
						localStorage['soundNotification'] = JSON.stringify(savedSquads);
					}
					else {
						savedSquads.push(squad);
						localStorage['soundNotification'] = JSON.stringify(savedSquads);
					}
				});
				
				for (var squad in savedSquads) {
					if (squads[savedSquads[squad]] > 0) {
						var song = "";
						if (ESLuserName == "Fran") {
							song = "https://prodigits.co.uk/content2/mp3-ringtones/tone/2015/various/preview/1b787xxp.mp3";
						}
						else {
							song = "https://soundbible.com/mp3/service-bell_daniel_simion.mp3";
						}
						
						var audio = new Audio(song);
						audio.volume = 1.0;
						audio.play();
					}
				}
			}
			
			//reload
			setTimeout(function() {
				window.location.reload();
			}, 60000 * AdminTicketAutoReloadTime);
		}
		
		// enable secret script
		var secretEnabled = false;
		var bypassConfirmation = false;
		
		// CTRL + SHIFT + E
		jQuery(document).on('keypress', function(e) {
			// CTRL + SHIFT + E
			if (e.ctrlKey && e.shiftKey && e.which == 5 && secretEnabled == false) {
				secretEnabled = true;
				
				jQuery('a[href*="/support/"].TextSP,a[href*="/support/"].TextS,a[href*="/protest/"].TextSP,a[href*="/protest/"].TextS').parent().parent().append('<td><a href="#" class="cTicketFast" title="Close ticket without answer"><small>&raquo;&nbsp;Close</small></a></td>');
				
				jQuery(document).on('click', '.cTicketFast', function(f) {
					f.preventDefault();
					
					var tLink = jQuery(this).parent().parent().find('a[href*="/support/"].TextSP').attr('href');
					var tSplitted = tLink.split('/');
					var tID = parseInt(tSplitted[tSplitted.length-2]);
					jQuery(this).CloseTicket(tLink, tID);
					
					var that = this;
					
					setTimeout(function(that){
						jQuery(that).parent().html('<small style="color:#009;">Ok!</small>');
					}.bind(this, that), 500);
				});
			}
			
			// CTRL + SHIFT + U
			if (secretEnabled == true && e.ctrlKey && e.shiftKey && e.which == 21) {
				bypassConfirmation = true;
			}
			
		});
		
		jQuery.fn.CloseTicket = function(ticketLink, ticketID) {
			if (ESLuserName == "yetjX" || bypassConfirmation == true || confirm("Are you sure you want to close this ticket without sending email response?")) {
				var ticket_link = window.location.origin + ticketLink;
				var ticket_link_splitted = ticketLink.split('/');
				
				console.log('TID: ' + ticketID);
				
				jQuery('body').append('<iframe style="display:none;" class="closeTicketInBackground_'+ticketID+'" src="'+ticket_link+'"></iframe>');
				
				jQuery('.closeTicketInBackground_'+ticketID).on('load', () => {
					
					var iframe = jQuery('.closeTicketInBackground_'+ticketID).contents();
					
					if (jQuery(iframe).find('form[name="answer"]').length > 0) {
						jQuery(iframe).find('[name="what"]').val('close');
						jQuery(iframe).find('[name="body"]').val('Ticket closed automatically...');
						
						setTimeout(function(){
							jQuery(iframe).find('form[name="answer"]').val('closed').eq(0).submit();
							setTimeout(function(ticket_id){
								jQuery('.closeTicketInBackground_'+ticket_id).remove();
							}.bind(this, ticket_id), 400);
						}, 500);
					}
				});
			}
		}
		
		// jQuery('[name="what"]').val('closed');
	}
	
	jQuery.fn.SettingsContent = function () {
	
		var content = '\
		<div class="settings_header">\
			<span class="close">&times;</span>\
			<h2>ESL Admin Helper - Settings</h2>\
		</div>\
		<div class="settings_body">\
			<h3>General settings:</h3>\
			<table class="SettingsTable">\
				<tr>\
					<th class="right">ESL nickname<span class="required">*</span>:</th>\
					<td><input type="text" id="ESLuserName" /></td>\
				</tr>\
				<tr>\
					<th class="right">ESL user ID<span class="required">*</span>:</th>\
					<td><input type="text" id="ESLuserID" /></td>\
				</tr>\
				<tr>\
					<th class="right">SectionID<span class="required">*</span>:</th>\
					<td><input type="text" id="ESLsectionID" /></td>\
				</tr>\
				<tr>\
					<th class="right">Section Name<span class="required">*</span>:</th>\
					<td><input type="text" id="ESLsectionName" /></td>\
				</tr>\
				<tr>\
					<td colspan="2"><small><span class="required">*</span> - required fields</small></td>\
				</tr>\
			</table>\
			\
			<h3>List matches - League link shortener:</h3>\
			<table style="border-spacing:0;margin-left:30px;">\
				<tr align="center" >\
					<th class="right">Numbers:</th>\
					<td>1</td>\
					<td>2</td>\
					<td>3</td>\
					<td>4</td>\
					<td>5</td>\
					<td>6</td>\
				</tr>\
				<tr>\
					<th class="right">Link:</th>\
					<td>/play</td>\
					<td>/leagueoflegends</td>\
					<td>/eu-nordic-east</td>\
					<td>/lol</td>\
					<td>/open</td>\
					<td>/5on5-play4fun-62-poland/</td>\
				</tr>\
				<tr>\
					<th class="right">Example:</th>\
					<td colspan="6"><strong>Start:</strong> 5 | <strong>Length:</strong> 2 | <strong>Output:</strong> /open/5on5-play4fun-62-poland/</td>\
				</tr>\
			</table>\
			<br />\
			<label>\
				<input type="checkbox" id="LMLinkCut">\
				Enable this option\
			</label>\
			<br />\
			<br />\
			<table class="SettingsTable">\
				<tr>\
					<th class="right">Start number:</th>\
					<td><input type="number" style="width:60px;padding-left:10px;" id="LMLinkCutStart" /></td>\
				</tr>\
				<tr>\
					<th class="right">Length:</th>\
					<td><input type="number" style="width:60px;padding-left:10px;" id="LMLinkCutLength" /></td>\
				</tr>\
			</table>\
			<br />\
			<label>\
				<input type="checkbox" id="LMDisplayCupName">\
				Display cup name under contestants\
			</label>\
			\
			<h3>Bracket</h3>\
			<label>\
				<input type="checkbox" id="OldBracketLink">\
				Display link to old bracket in menu\
			</label>\
			<br />\
			<!--<label>\
				<input type="checkbox" id="AMBracketLink">\
				Display link to Admin Match in bracket\
			</label>\
			<br />-->\
			<br />\
			\
			<h3>Match</h3>\
			<label>\
				<input type="checkbox" id="MatchAutoLoadChat">\
				Automatically load match <b>Chatlog</b> on match page\
			</label>\
			<br />\
			<label>\
				<input type="checkbox" id="MatchAutoLoadLog">\
				Automatically load match <b>Logfile</b> on match page\
			</label>\
			<br />\
			<label>\
				<input type="checkbox" id="MatchGiveWin">\
				Show buttons to give win for one of the opponents from match page\
			</label>\
			<br />\
			<br />\
			<label>\
				<input type="checkbox" id="FFA_Manager_Tab_helper">\
				Enable TAB button script during inserting results in FFA manager.<br><small>Now when you press TAB button it will focus and select content of the next player kills</small>\
			</label>\
			<br />\
			<br />\
			\
			<h3>Own navnode links or normal links in menu:</h3>\
			<label><input type="radio" name="NavnodesLeftRight" value="left">Add links to the left of the Admin button</label>&nbsp;&nbsp;\
			<label><input type="radio" name="NavnodesLeftRight" value="right">Add links to the right of the Admin button</label>\
			<br />\
			<br />\
			<table id="NavnodeTable">\
				<thead>\
					<tr>\
						<th class="settings_sort_column">Description</th>\
						<th>Navnode / Link</th>\
						<th>Actions</th>\
					</tr>\
				</thead>\
				<tbody>\
				</tbody>\
			</table>\
			<br />\
			<span class="NavnodeAdd">&raquo; Add new navnode/link</span>\
			<br />\
			<br />\
			\
			\
			<h3>Seeding slugs:</h3>\
			<table id="SlugTable">\
				<thead>\
					<tr>\
						<th class="settings_sort_column">Description</th>\
						<th>Slug</th>\
						<th>Actions</th>\
					</tr>\
				</thead>\
				<tbody>\
				</tbody>\
			</table>\
			<br />\
			<span class="SlugAdd">&raquo; Add new slug</span>\
			<br />\
			<br />\
			\
			<h3>Penalty Points Reasons:</h3>\
			<table id="PPReasonsTable">\
				<thead>\
					<tr>\
						<th class="settings_sort_column">Reason</th>\
						<th>Penalty Points</th>\
						<th>Actions</th>\
					</tr>\
				</thead>\
				<tbody>\
				</tbody>\
			</table>\
			<br />\
			<span class="PPReasonsAdd">&raquo; Add new reason</span>\
			<br />\
			<br />\
			\
			<h3>Leaguejoins reject Reasons:</h3>\
			<table id="LJReasonsTable">\
				<thead>\
					<tr>\
						<th class="settings_sort_column">Reason</th>\
						<th>Actions</th>\
					</tr>\
				</thead>\
				<tbody>\
				</tbody>\
			</table>\
			<br />\
			<span class="LJReasonsAdd">&raquo; Add new reason</span>\
			<br />\
			<br />\
			\
			<h3>Tickets</h3>\
			<label>\
				<input type="checkbox" id="AdminTicketAutoReload">\
				Automatically reload page with tickets\
			</label>\
			<table class="SettingsTable">\
				<tr>\
					<th class="right">Time to reload page in minutes:</th>\
					<td><input type="number" id="AdminTicketAutoReloadTime" style="width:60px;padding-left:10px;" /></td>\
					<td><small>Page will be reloaded every X min. (Min. 0.5 min)</small></td>\
				</tr>\
			</table>\
			<br />\
			<label>\
				<input type="checkbox" id="AdminTicketSoundNotification">\
				Sound notification about open tickets in selected squads\
			</label>\
			<span class="AdminTicketSoundNotification"></span> <span class="AdminTicketSoundNotificationClear">&raquo; clear selected squads</span>\
			<br />\
			<h4>Predefined move Admin:Squad / Squad:</h4>\
			<table id="TicketsMoveTable">\
				<thead>\
					<tr>\
						<th class="settings_sort_column">Description</th>\
						<th>Admin:Squad / Squad</th>\
						<th>Actions</th>\
					</tr>\
				</thead>\
				<tbody>\
				</tbody>\
			</table>\
			<br />\
			<span class="TicketsMoveAdd">&raquo; Add new Admin:Squad / Squad</span>\
			<br />\
			<h4>Predefined answers for tickets:</h4>\
			<table id="TicketsTable">\
				<thead>\
					<tr>\
						<th class="settings_sort_column">Title</th>\
						<th>Content</th>\
						<th>Actions</th>\
					</tr>\
				</thead>\
				<tbody>\
				</tbody>\
			</table>\
			<br />\
			<span class="TicketsAdd">&raquo; Add new answer</span>\
			<br />\
			<h4>Predefined answers for match comments:</h4>\
			<table id="MCommentsTable">\
				<thead>\
					<tr>\
						<th class="settings_sort_column">Title</th>\
						<th>Content</th>\
						<th>Actions</th>\
					</tr>\
				</thead>\
				<tbody>\
				</tbody>\
			</table>\
			<br />\
			<span class="MCommentAdd">&raquo; Add new answer</span>\
			<br />\
			<br />\
			\
			<div id="status"></div>\
			<button id="save_settings">Save</button><br /><br />\
			<hr>\
			<h3>Import & Export options:</h3>\
			<button id="exportSettings">Export Settings</button>\
			<button id="importSettings">Import Settings</button>\
			<br />\
			<br />\
			<label>\
				<input type="checkbox" id="importWithoutRemoving">\
				Import settings without removing previous settings\
			</label>\
			<br /><br />\
			<hr>\
			<h3>Support</h3>\
			<form action="https://www.paypal.com/donate" method="post" target="_top">\
				<input type="hidden" name="business" value="CCF7V6XZ7C9S6" />\
				<input type="hidden" name="currency_code" value="EUR" />\
				<input type="image" src="https://www.paypalobjects.com/en_US/PL/i/btn/btn_donateCC_LG.gif" border="0" name="submit" title="PayPal - The safer, easier way to pay online!" alt="Donate with PayPal button" />\
				<img alt="" border="0" src="https://www.paypal.com/en_PL/i/scr/pixel.gif" width="1" height="1" />\
			</form>\
			If you like that script and want to support his author fell free to click donate button ;)<br>\
			Thank you <3\
			<br><br><br>\
		</div>\
		<div class="settings_footer">\
			<small>&copy; Script created by <a href="https://play.eslgaming.com/player/4518521/" target="_blank">Kamil yetj Sękalski</a> v.'+s_version+'</small>\
		</div>';
	
		return content;
	};
	
	jQuery.fn.OpenSettingsMenu = function () {
		jQuery('.settings_overlay').show();
	}
	
	jQuery.fn.CloseSettingsMenu = function () {
		jQuery('.settings_overlay').hide();
	}
	
	// action to open and load settings from menu
	jQuery(document).on('click', '#script_settings', function(e) {
		if (jQuery('.settings_overlay').is(':hidden')) {
			jQuery(this).OpenSettingsMenu();
			jQuery(this).LoadSettings();
		}
		e.preventDefault();
	});
	
	// close settings window
	jQuery(document).on('click', '.close', function() {
		jQuery(this).CloseSettingsMenu();
	});
	
	// clear selected squads for sounds notifications
	jQuery(document).on('click', '.AdminTicketSoundNotificationClear', function() {
		localStorage["soundNotification"] = "[]";
		jQuery('.AdminTicketSoundNotification').text("[]");
	});
	
	// save settings
	jQuery(document).on('click', '#save_settings', function() {
		ESLuserName = $('#ESLuserName').val().replace(/"/g,'');
		ESLuserID = parseInt($('#ESLuserID').val());
		ESLsectionID = parseInt($('#ESLsectionID').val());
		ESLsectionName = $('#ESLsectionName').val().replace(/"/g,'');
		
		ParsedNavnodes = {};
		$('#NavnodeTable tbody tr').each(function(e) {
			var description = $(this).find('td').eq(0).find('input').val().replace(/"/g,'');
			var navnode = $(this).find('td').eq(1).find('input').val().replace(/"/g,'');
			
			if (description.length > 0 && navnode.length > 0) {
				ParsedNavnodes[e] = [];
				ParsedNavnodes[e].push(escape(description));
				ParsedNavnodes[e].push(escape(navnode));
			}
		});
		ParsedSlugs = {};
		$('#SlugTable tbody tr').each(function(e) {
			var description = $(this).find('td').eq(0).find('input').val().replace(/"/g,'');
			var slug = $(this).find('td').eq(1).find('input').val().replace(/"/g,'');
			
			if (description.length > 0 && slug.length > 0) {
				ParsedSlugs[e] = [];
				ParsedSlugs[e].push(escape(description));
				ParsedSlugs[e].push(escape(slug));
			}
		});
		ParsedPPReasons = {};
		$('#PPReasonsTable tbody tr').each(function(e) {
			var reason = $(this).find('td').eq(0).find('input').val().replace(/"/g,'');
			var points = parseInt($(this).find('td').eq(1).find('input').val());
			
			if (reason.length > 0 && points > 0) {
				ParsedPPReasons[e] = [];
				ParsedPPReasons[e].push(escape(reason));
				ParsedPPReasons[e].push(escape(points));
			}
		});
		ParsedLJReasons = {};
		$('#LJReasonsTable tbody tr').each(function(e) {
			var reason = $(this).find('td').eq(0).find('input').val().replace(/"/g,'');
			
			if (reason.length > 0) {
				ParsedLJReasons[e] = escape(reason);
			}
		});
		ParsedTickets = {};
		jQuery('#TicketsTable tbody tr').each(function(e) {
			var title = $(this).find('td').eq(0).find('input').val();
			var content = $(this).find('td').eq(1).find('textarea').val();
			
			if (title.length > 0 && content.length > 0) {
				ParsedTickets[e] = [];
				ParsedTickets[e].push(escape(title));
				ParsedTickets[e].push(escape(content));
			}
		});
		ParsedMComments = {};
		jQuery('#MCommentsTable tbody tr').each(function(e) {
			var title = $(this).find('td').eq(0).find('input').val().replace(/"/g,'');
			var content = $(this).find('td').eq(1).find('textarea').val().replace(/"/g,'');
			
			if (title.length > 0 && content.length > 0) {
				ParsedMComments[e] = [];
				ParsedMComments[e].push(escape(title));
				ParsedMComments[e].push(escape(content));
			}
		});
		ParsedTicketsMove = {};
		$('#TicketsMoveTable tbody tr').each(function(e) {
			var description = $(this).find('td').eq(0).find('input').val().replace(/"/g,'');
			var adminsquad = $(this).find('td').eq(1).find('input').val().replace(/"/g,'');
			
			if (description.length > 0 && adminsquad.length > 0) {
				ParsedTicketsMove[e] = [];
				ParsedTicketsMove[e].push(escape(description));
				ParsedTicketsMove[e].push(escape(adminsquad));
			}
		});
		LMLinkCut = jQuery('#LMLinkCut').prop('checked') ? 1 : 0;
		LMDisplayCupName = jQuery('#LMDisplayCupName').prop('checked') ? 1 : 0;
		
		NavnodesLeftRight = jQuery('input[name="NavnodesLeftRight"][value="right"]').prop('checked') ? 1 : 0;
		
		OldBracketLink = jQuery('#OldBracketLink').prop('checked') ? 1 : 0;
		AMBracketLink = jQuery('#AMBracketLink').prop('checked') ? 1 : 0;
		
		MatchAutoLoadChat = jQuery('#MatchAutoLoadChat').prop('checked') ? 1 : 0;
		MatchAutoLoadLog = jQuery('#MatchAutoLoadLog').prop('checked') ? 1 : 0;
		MatchGiveWin = jQuery('#MatchGiveWin').prop('checked') ? 1 : 0;
		
		FFA_Manager_Tab_helper = jQuery('#FFA_Manager_Tab_helper').prop('checked') ? 1 : 0;
		
		AdminTicketAutoReload = jQuery('#AdminTicketAutoReload').prop('checked') ? 1 : 0;
		
		AdminTicketSoundNotification = jQuery('#AdminTicketSoundNotification').prop('checked') ? 1 : 0;
		
		AdminTicketAutoReloadTime = parseFloat(jQuery('#AdminTicketAutoReloadTime').val());
		
		if (AdminTicketAutoReloadTime < 0.5 && ESLuserName != "yetjX") { AdminTicketAutoReloadTime = 1; }
		
		LMLinkCutStart = parseInt(jQuery('#LMLinkCutStart').val());
		LMLinkCutLength = parseInt(jQuery('#LMLinkCutLength').val());
		
		options = {ESLuserName: ESLuserName, ESLuserID: ESLuserID, ESLsectionID: ESLsectionID, ESLsectionName: ESLsectionName, Navnodes: ParsedNavnodes, Slugs: ParsedSlugs, PPReasons: ParsedPPReasons, LJReasons: ParsedLJReasons, MComments: ParsedMComments, Tickets: ParsedTickets, TicketsMove: ParsedTicketsMove, LMLinkCut: LMLinkCut, LMDisplayCupName: LMDisplayCupName, NavnodesLeftRight: NavnodesLeftRight, OldBracketLink: OldBracketLink, AMBracketLink: AMBracketLink, MatchAutoLoadChat: MatchAutoLoadChat, MatchAutoLoadLog: MatchAutoLoadLog, MatchGiveWin: MatchGiveWin, FFA_Manager_Tab_helper: FFA_Manager_Tab_helper, AdminTicketAutoReload: AdminTicketAutoReload, AdminTicketSoundNotification: AdminTicketSoundNotification, AdminTicketAutoReloadTime: AdminTicketAutoReloadTime, LMLinkCutStart: LMLinkCutStart, LMLinkCutLength: LMLinkCutLength};
		
		localStorage['ESLuserName'] = ESLuserName;
		localStorage['ESLuserID'] = ESLuserID;
		localStorage['ESLsectionID'] = ESLsectionID;
		localStorage['ESLsectionName'] = ESLsectionName;
		localStorage['Navnodes'] = JSON.stringify(ParsedNavnodes);
		localStorage['Slugs'] = JSON.stringify(ParsedSlugs);
		localStorage['PPReasons'] = JSON.stringify(ParsedPPReasons);
		localStorage['LJReasons'] = JSON.stringify(ParsedLJReasons);
		localStorage['MComments'] = JSON.stringify(ParsedMComments);
		localStorage['Tickets'] = JSON.stringify(ParsedTickets);
		localStorage['TicketsMove'] = JSON.stringify(ParsedTicketsMove);
		localStorage['LMLinkCut'] = LMLinkCut;
		localStorage['LMDisplayCupName'] = LMDisplayCupName;
		localStorage['NavnodesLeftRight'] = NavnodesLeftRight;
		localStorage['OldBracketLink'] = OldBracketLink;
		localStorage['AMBracketLink'] = AMBracketLink;
		localStorage['MatchAutoLoadChat'] = MatchAutoLoadChat;
		localStorage['MatchAutoLoadLog'] = MatchAutoLoadLog;
		localStorage['MatchGiveWin'] = MatchGiveWin;
		localStorage['FFA_Manager_Tab_helper'] = FFA_Manager_Tab_helper;
		localStorage['AdminTicketAutoReload'] = AdminTicketAutoReload;
		localStorage['AdminTicketSoundNotification'] = AdminTicketSoundNotification;
		localStorage['AdminTicketAutoReloadTime'] = AdminTicketAutoReloadTime;
		localStorage['LMLinkCutStart'] = LMLinkCutStart;
		localStorage['LMLinkCutLength'] = LMLinkCutLength;
		
		jQuery('#status').html('Settings saved.<br /><br />');
		setTimeout(function() {
			jQuery('#status').text('');
		}, 5000);
	});
	
	// add new navnode / link
	jQuery(document).on('click', '.NavnodeAdd', function() {
		var tmp = '<tr><td><input type="text" value="" style="width:100px;" /></td><td><input type="text" value="" style="width:400px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="NavnodeRemove">&times;</span></td></tr>';
		jQuery('#NavnodeTable tbody').append(tmp);
	});
	
	// add new slug
	jQuery(document).on('click', '.SlugAdd', function() {
		var tmp = '<tr><td><input type="text" value="" style="width:200px;" /></td><td><input type="text" value="" style="width:200px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="SlugRemove">&times;</span></td></tr>';
		jQuery('#SlugTable tbody').append(tmp);
	});
	
	// remove options
	jQuery(document).on('click', '.NavnodeRemove, .SlugRemove, .PPReasonsRemove, .LJReasonsRemove, .TicketsRemove, .MCommentsRemove, .TicketsMoveRemove', function() {
		jQuery(this).parent().parent().remove();
	});
	
	// add new PP reason
	jQuery(document).on('click', '.PPReasonsAdd', function() {
		var tmp = '<tr><td><input type="text" value="" style="width:300px;" /></td><td><input type="number" value="" style="width:40px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="PPReasonsRemove">&times;</span></td></tr>';
		jQuery('#PPReasonsTable tbody').append(tmp);
	});
	
	// add new LJ reject reason
	jQuery(document).on('click', '.LJReasonsAdd', function() {
		var tmp = '<tr><td><input type="text" value="" style="width:300px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="LJReasonsRemove">&times;</span></td></tr>';
		jQuery('#LJReasonsTable tbody').append(tmp);
	});
	
	// add new ticket content
	jQuery(document).on('click', '.TicketsAdd', function() {
		var tmp = '<tr>\
			<td><input type="text" style="width:200px;" /></td>\
			<td><textarea rows="5" cols="40" style="width:300px;"></textarea></td>\
			<td class="settings_right"><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="TicketsRemove">&times;</span></td></tr>';
		jQuery('#TicketsTable tbody').append(tmp);
	});
	
	// add new Match comment content
	jQuery(document).on('click', '.MCommentAdd', function() {
		var tmp = '<tr>\
			<td><input type="text" style="width:200px;" /></td>\
			<td><textarea rows="5" cols="40" style="width:300px;"></textarea></td>\
			<td class="settings_right"><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="MCommentsRemove">&times;</span></td></tr>';
		jQuery('#MCommentsTable tbody').append(tmp);
	});
	
	// add new ticket move
	jQuery(document).on('click', '.TicketsMoveAdd', function() {
		var tmp = '<tr><td><input type="text" value="" style="width:200px;" /></td><td><input type="text" value="" style="width:100px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="TicketsMoveRemove">&times;</span></td></tr>';
		jQuery('#TicketsMoveTable tbody').append(tmp);
	});
	
	// move up
	jQuery(document).on('click', '.settings_up', function(e) {
		var wrapper = jQuery(this).closest('tr');
		wrapper.insertBefore(wrapper.prev());
	});
	
	// move down
	jQuery(document).on('click', '.settings_down', function(e) {
		var wrapper = jQuery(this).closest('tr');
		wrapper.insertAfter(wrapper.next());
	});
	
	jQuery(document).on('click', 'th.settings_sort_column', function(e) {
		var sortOrder = jQuery(this).hasClass('settings_sorted_desc') ? -1 : 1;
		var arrData = jQuery(this).closest('table').find('tbody >tr:has(td)').get();
		var thisTable = jQuery(this).closest('table');

		arrData.sort(function(a, b) {
			var val1 = jQuery(a).children('td').eq(0).children('input').eq(0).val().toUpperCase();
			var val2 = jQuery(b).children('td').eq(0).children('input').eq(0).val().toUpperCase();
			if (jQuery.isNumeric(val1) && jQuery.isNumeric(val2))
				return sortOrder == 1 ? val1 - val2 : val2 - val1;
			else
			return (val1 < val2) ? -sortOrder : (val1 > val2) ? sortOrder : 0;
		});
		jQuery.each(arrData, function(index, row) {
			jQuery(thisTable).find('tbody').append(row);
		});
		
		if (jQuery(this).hasClass('settings_sorted_desc')) {
			jQuery(this).removeClass('settings_sorted_desc').addClass('settings_sorted_asc');
		}
		else {
			jQuery(this).removeClass('settings_sorted_asc').addClass('settings_sorted_desc');
		}
	});
	
	// export saved settings
	jQuery(document).on('click', '#exportSettings', function() {
		
		var options2 = {ESLuserName: ESLuserName, ESLuserID: ESLuserID, ESLsectionID: ESLsectionID, ESLsectionName: ESLsectionName, Navnodes: Navnodes, Slugs: Slugs, PPReasons: PPReasons, LJReasons: LJReasons, MComments: MComments, TicketsMove: TicketsMove, Tickets: escape(Tickets), LMLinkCut: LMLinkCut, LMDisplayCupName: LMDisplayCupName, NavnodesLeftRight: NavnodesLeftRight, OldBracketLink: OldBracketLink, AMBracketLink: AMBracketLink, MatchAutoLoadChat: MatchAutoLoadChat, MatchAutoLoadLog: MatchAutoLoadLog, MatchGiveWin: MatchGiveWin, FFA_Manager_Tab_helper: FFA_Manager_Tab_helper, AdminTicketAutoReload: AdminTicketAutoReload, AdminTicketSoundNotification: AdminTicketSoundNotification, AdminTicketAutoReloadTime: AdminTicketAutoReloadTime, LMLinkCutStart: LMLinkCutStart, LMLinkCutLength: LMLinkCutLength}
		
		
		prompt('If you want to export your settings to share it with other admins, just copy text below:', JSON.stringify(options2));
	});
	
	// import settings
	jQuery(document).on('click', '#importSettings', function() {
		
		var importedSettingsText = prompt('If you want to import settings shared by someone else, just paste below shared text:', '');
	
		if (importedSettingsText) {
			try {
				var importedSettings = JSON.parse(importedSettingsText);
				
				if ('ESLuserName' in importedSettings) {
					jQuery('#ESLuserName').val( importedSettings.ESLuserName );
				}
				if ('ESLuserID' in importedSettings) {
					jQuery('#ESLuserID').val( importedSettings.ESLuserID );
				}
				if ('ESLsectionID' in importedSettings) {
					jQuery('#ESLsectionID').val( importedSettings.ESLsectionID );
				}
				if ('ESLsectionName' in importedSettings) {
					jQuery('#ESLsectionName').val( importedSettings.ESLsectionName );
				}
				
				if ('Navnodes' in importedSettings) {
					if (jQuery('#importWithoutRemoving').prop('checked') == 0) {
						jQuery('.NavnodeRemove').each(function() {
							jQuery(this).parent().parent().remove();
						});
					}
					
					jQuery.each(JSON.parse(unescape(importedSettings.Navnodes)), function(idx, obj) {
						var description = unescape(obj[0]);
						var navnode_id = unescape(obj[1]);
						
						var tmp = '<tr><td><input type="text" value="'+description+'" style="width:100px;" /></td><td><input type="text" value="'+navnode_id+'" style="width:400px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="NavnodeRemove">&times;</span></td></tr>';
						jQuery('#NavnodeTable tbody').append(tmp);
					});
				}
				
				if ('Slugs' in importedSettings) {
					jQuery('.SlugRemove').each(function() {
						jQuery(this).parent().parent().remove();
					});
					
					jQuery.each(JSON.parse(unescape(importedSettings.Slugs)), function(idx, obj) {
						var description = unescape(obj[0]);
						var slug_id = unescape(obj[1]);
						
						var tmp = '<tr><td><input type="text" value="'+description+'" style="width:200px;" /></td><td><input type="text" value="'+slug_id+'" style="width:200px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="SlugRemove">&times;</span></td></tr>';
						jQuery('#SlugTable tbody').append(tmp);
					});
				}
				
				if ('TicketsMove' in importedSettings) {
					jQuery('.TicketsMoveRemove').each(function() {
						jQuery(this).parent().parent().remove();
					});
					
					jQuery.each(JSON.parse(unescape(importedSettings.TicketsMove)), function(idx, obj) {
						var description = unescape(obj[0]);
						var adminsquad = unescape(obj[1]);
						
						var tmp = '<tr><td><input type="text" value="'+description+'" style="width:200px;" /></td><td><input type="text" value="'+adminsquad+'" style="width:100px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="TicketsMoveRemove">&times;</span></td></tr>';
						jQuery('#TicketsMoveTable tbody').append(tmp);
					});
				}
				
				if ('PPReasons' in importedSettings) {
					jQuery('.PPReasonsRemove').each(function() {
						jQuery(this).parent().parent().remove();
					});
					
					jQuery.each(JSON.parse(unescape(importedSettings.PPReasons)), function(idx, obj) {
						var reason = unescape(obj[0]);
						var points = unescape(obj[1]);
						
						var tmp = '<tr><td><input type="text" value="'+reason+'" style="width:300px;" /></td><td><input type="number" value="'+points+'" style="width:40px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="PPReasonsRemove">&times;</span></td></tr>';
						jQuery('#PPReasonsTable tbody').append(tmp);
					});
				}
				
				if ('LJReasons' in importedSettings) {
					jQuery('.LJReasonsRemove').each(function() {
						jQuery(this).parent().parent().remove();
					});
					
					jQuery.each(JSON.parse(unescape(importedSettings.LJReasons)), function(idx, obj) {
						var reason = unescape(obj);
						
						var tmp = '<tr><td><input type="text" value="'+reason+'" style="width:300px;" /></td><td><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="LJReasonsRemove">&times;</span></td></tr>';
						jQuery('#LJReasonsTable tbody').append(tmp);
					});
				}
				
				if ('Tickets' in importedSettings) {
					if (jQuery('#importWithoutRemoving').prop('checked') == 0) {
						jQuery('.TicketsRemove').each(function() {
							jQuery(this).parent().parent().remove();
						});
					}
					
					jQuery.each(JSON.parse(unescape(importedSettings.Tickets)), function(idx, obj) {
						var title = unescape(obj[0]);
						var content = unescape(obj[1]);
						
						var tmp = '<tr>\
							<td><input type="text" value="'+title+'" style="width:200px;" /></td>\
							<td><textarea rows="5" cols="40" style="width:300px;">'+content+'</textarea></td>\
							<td class="settings_right"><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="TicketsRemove">&times;</span></td></tr>';
						jQuery('#TicketsTable tbody').append(tmp);
					});
				}
				
				if ('MComments' in importedSettings) {
					jQuery('.MCommentsRemove').each(function() {
						jQuery(this).parent().parent().remove();
					});
					
					jQuery.each(JSON.parse(unescape(importedSettings.MComments)), function(idx, obj) {
						var title = unescape(obj[0]);
						var content = unescape(obj[1]);
						
						var tmp = '<tr>\
							<td><input type="text" value="'+title+'" style="width:200px;" /></td>\
							<td><textarea rows="5" cols="40" style="width:300px;">'+content+'</textarea></td>\
							<td class="settings_right"><span class="settings_up">&#9650;</span><span class="settings_down">&#9660;</span>&nbsp;<span class="MCommentsRemove">&times;</span></td></tr>';
						jQuery('#MCommentsTable tbody').append(tmp);
					});
				}
				
				if ('NavnodesLeftRight' in importedSettings) {
					if (importedSettings.NavnodesLeftRight) {
						jQuery('input[name="NavnodesLeftRight"][value="right"]').prop('checked', true);
					}
					else {
						jQuery('input[name="NavnodesLeftRight"][value="left"]').prop('checked', true);
					}
				}
				if ('OldBracketLink' in importedSettings) {
					jQuery('#OldBracketLink').prop('checked', parseInt(importedSettings.OldBracketLink));
				}
				if ('AMBracketLink' in importedSettings) {
					jQuery('#AMBracketLink').prop('checked', parseInt(importedSettings.AMBracketLink));
				}
				if ('MatchAutoLoadChat' in importedSettings) {
					jQuery('#MatchAutoLoadChat').prop('checked', parseInt(importedSettings.MatchAutoLoadChat));
				}
				if ('MatchAutoLoadLog' in importedSettings) {
					jQuery('#MatchAutoLoadLog').prop('checked', parseInt(importedSettings.MatchAutoLoadLog));
				}
				if ('MatchGiveWin' in importedSettings) {
					jQuery('#MatchGiveWin').prop('checked', parseInt(importedSettings.MatchGiveWin));
				}
				if ('FFA_Manager_Tab_helper' in importedSettings) {
					jQuery('#FFA_Manager_Tab_helper').prop('checked', parseInt(importedSettings.FFA_Manager_Tab_helper));
				}
				if ('AdminTicketAutoReload' in importedSettings) {
					jQuery('#AdminTicketAutoReload').prop('checked', parseInt(importedSettings.AdminTicketAutoReload));
				}
				if ('AdminTicketSoundNotification' in importedSettings) {
					jQuery('#AdminTicketSoundNotification').prop('checked', parseInt(importedSettings.AdminTicketSoundNotification));
				}
				if ('AdminTicketAutoReloadTime' in importedSettings) {
					jQuery('#AdminTicketAutoReloadTime').val( importedSettings.AdminTicketAutoReloadTime);
				}
				if ('LMLinkCut' in importedSettings) {
					jQuery('#LMLinkCut').prop('checked', parseInt(importedSettings.LMLinkCut));
				}
				if ('LMDisplayCupName' in importedSettings) {
					jQuery('#LMDisplayCupName').prop('checked', parseInt(importedSettings.LMDisplayCupName));
				}
				if ('LMLinkCutStart' in importedSettings) {
					jQuery('#LMLinkCutStart').val( importedSettings.LMLinkCutStart );
				}
				if ('LMLinkCutLength' in importedSettings) {
					jQuery('#LMLinkCutLength').val( importedSettings.LMLinkCutLength );
				}
				
			} catch (e) {
				alert('Something went wrong. Maske sure that you copied and pasted correct string.');
			}
		}
	});

});


/*

Changelog - https://jscompress.com/

2.3.20
- Fixed issue where old Admin Panel was removed and caused issues with script

2.3.19
- Added option to get current rank and sort table in /admin_league_contestants/ for APEXLEGENDS navnode
-- After that you will see additional column with points next to AWAY column
--- Players with less than 40 points will have red background
--- Players with less than 50 points but more or equal 40 points will have yellow background
--- Players with more or equal 50 points will have green background
- Added optin to automatically set away all players with less than 40 points in /admin_league_contestants/ for APEXLEGENDS navnode

2.3.18
- Fixed/Improved option to export and import script settings
- Updated Warface league contestants function when you click on "» Set players away" script will set away players with less than 48 points
-- if player have less than 48 points - red background
-- if player have between 48 and 60 points - yellow background
-- if player have 60 or more points - green background
-- when script finish setting players as AWAY will also order players based on the ranking points ;)
- Added link to script in new Admin Menu
- Added option to close ticket from ticket list (visible only for specific members)

2.3.17
- Added option to set away all players who have less than 64 poitns in WARFACE navnode
-- After that you will see additional column with points next to AWAY column
-- Players with 64 or more points will get green background in AWAY column and the rest will get red background

2.3.16
- Fixed loading of match logs to matchpage

2.3.15
- Added PayPay support

2.3.14
- Fixed error on ticket page connected with notifications witch caused sometimes problem with refreshing page and sending notifications

2.3.13
- Added option which prevent to close already closed match using links on top of the match page
- Added option to give random win from "Swiss Matches" list, it also check if match is already closed or if there is any result from player and display error when it happen and don't close match - https://i.imgur.com/EscEUoR.png
- Changed minimum value of refresh page rate from 1 to 0.5
- Added option to enable sound notifications about new tickets in selected squads. Simply select squads and leave page with tickets open, if there will be any new not assigned ticket you will get sound notification - https://i.imgur.com/euiCo0J.png
- In script settings you can enable that option to see checkbox "sound notification" and also you can clear all selected squads from notification list - https://i.imgur.com/H2mnVP0.png

2.3.12
- Added option to open match in Match page - https://i.imgur.com/M0U9ZSR.png
- Added option to request new lobby in Match page when you are in navnode fifa/playstation - https://i.imgur.com/M0U9ZSR.png
- Returned old format for match generation due to reverting changes on ESL
- Added option in admin_swiss/ranking to uncheck all players who have status "Away" on specific page - https://i.imgur.com/sMusBR6.png

2.3.11
- Fixed date format in callendar during bracket generation

2.3.10.1
- Added option to give random win in Match Page - https://i.imgur.com/piziUua.png

2.3.10
- Added option to give win for contestants in Match Page - https://i.imgur.com/zqNvC8t.png
- Added new option in settings which can enable/disable above option

2.3.9
- Removed option to give default win for contestants in admin_match
- Removed link to protest from match menu
- Added option to add predefined match comments

2.3.8
- Added links in PUBG Match page to "Admin match" and "Enter results" - https://i.imgur.com/brWSc4C.png
- Added option to edit last started round in FFA Manager. By clicking on (1) options to edit will appear (2) - https://i.imgur.com/ZL0P8ml.png

2.3.7
- Added Match chat logs into PUBG match page - https://i.imgur.com/1P34xkz.png

2.3.6
- Removed option to add AM link to the old bracket

2.3.5
- Added option to Ffa Score Configuration to automatically calc points per kill based on first value

2.3.4
- Added option to FFA Manager to highlight unknown values

2.3.3
- Added killcache to old bracket link

2.3.2
- Added option to set all contestants as unconfirm with one click

2.3.1
- Added barrage predefined reason for insult squad

2.3
- Addded helper script for FFA Manager. Now when you press TAB button it will focus and select content of the next player kills

2.2
- Added link to the old bracket into the menu - https://i.imgur.com/THNbyxC.png
- Added option in settings to enable displaying link to the old bracket in menu, in default it's set to ON 
- Added automatically fetching players ranks for Tanki Online in adminview of leaguejoins members based on their Tanki Online Nickname - https://i.imgur.com/hoiFiaj.png

2.1
- Auto reload ticket page at specific time (possibility to enable this option and set time in settings) - https://i.imgur.com/u9noweT.png
- Autoloading chatlog and logfile into match (possibility to enable this option in settings b[if you don't need it, don't use it]b) - https://i.imgur.com/HTtrs25.png
- Possibility to add own navnode links or other useful links into admin menu - https://i.imgur.com/CYuLvlW.png
- In every match will be added link to protest in match menu (if there is a protest it will redirect you directly to the protest ticket, if not it will redirect you to error page) - https://i.imgur.com/2IXvu5R.png
- Displaying date of the start of each round in the top of the bracket, additionally when all matches in the round are closed, color of the date changes to the green - https://i.imgur.com/Vie5Tsq.png
- Possibility to move ticket to predefined Admin:Squad or only Squad (depends if you insert only squad or admin:squad, this field will be filled) - https://i.imgur.com/AeSiL75.png







*/