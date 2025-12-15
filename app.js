var buttons = document.querySelectorAll('#dark-mode-btn');
var body = document.body;

function setButtonText() {
	var isDark = body.classList.contains('dark');
	for (var i = 0; i < buttons.length; i++) {
		buttons[i].textContent = isDark ? 'Switch To Light Mode' : 'Switch To Dark Mode';
	}
}

function toggleDarkMode() {
	if (body.classList.contains('dark')) {
		body.classList.remove('dark');
		try { localStorage.setItem('darkMode', 'false'); } catch (e) {}
	} else {
		body.classList.add('dark');
		try { localStorage.setItem('darkMode', 'true'); } catch (e) {}
	}
	setButtonText();
}

for (var i = 0; i < buttons.length; i++) {
	buttons[i].addEventListener('click', toggleDarkMode);
}

// initialize from saved preference
try {
	if (localStorage.getItem('darkMode') === 'true') {
		body.classList.add('dark');
	}
} catch (e) {}

setButtonText();


