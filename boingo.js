$('form').submit(translate);
$('#word').focus();

function show_result(data, language) {
    $.each(data.query.pages, function(page_id, page) {
        if (page.iwlinks === undefined) {
            $("#result ul").append('no results');
            return false;
            }
        $.each(page.iwlinks, function(ordinal, translatedWord) {
            var interwikiReturnString = translatedWord['*'];
            interwikiReturnString = interwikiReturnString.replace('Special:Search/', '').replace('_', ' ');
            $("#result ul").append('<li>' + language + ': ' + interwikiReturnString + '</li>');
            })
        })
    }

function translate() {
    $.each($('#target').val().split(','), function(ordinal, language) {
        $.ajax({
            url: 'https://' + $('#origin').val() + '.wiktionary.org/w/api.php',
            data: {
                action: 'query',
                prop: 'iwlinks',
                format: 'json',
                iwlimit: 30,
                iwprefix: language,
                titles: $('#word').val(),
                },
            dataType: 'jsonp',
            success: function(data) {
                show_result(data, language);
                }
            });
        $("#result ul").text('');
        });
    return false;
    }
