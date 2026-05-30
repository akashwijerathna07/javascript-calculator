let formulaText = '';
let justCalculated = false;

const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');

    document.querySelector('.js-toggle-btn')
        .classList.replace('fa-moon', 'fa-sun');
}

document.querySelectorAll('.js-button')
    .forEach((button) =>{
        button.addEventListener('click', () => {
            const value = button.textContent;
            
            if (value === '=') {
                if(!justCalculated) {
                    try {
                        const result = eval(formulaText).toString();
                        formulaText = result;
                        justCalculated = true;
                    } catch (error) {
                        formulaText = 'Error';
                        justCalculated = true;
                    }
                }
            } else if (value === 'C') {
                formulaText = '';
            } else {
                if (justCalculated) {
                    formulaText = '';
                    justCalculated = false;
                }
                formulaText += value;
            }

            document.querySelector('.js-result').innerHTML = formulaText || '00';
        });
        
    });

const themeIcon = document.querySelector('.js-toggle-btn');

themeIcon.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    themeIcon.classList.toggle('fa-moon');
    themeIcon.classList.toggle('fa-sun');

    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

