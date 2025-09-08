const createAutoComplete = ({ root, renderOption, onOptionSelect, inputValue, fetchData }) => {
    root.innerHTML = `
        <label><b>Search</b></label>
        <input class="input" />
        <div class="dropdown">
            <div class="dropdown-menu">
                <div class="dropdown-content results"></div>
            </div>
        </div>        
    `;

    //*SELECTORS FOR THE INPUT BOX, DROPDOWN BOX, RESULTS BOX WRAPPED**//
    const input = root.querySelector('input');
    const dropdown = root.querySelector('.dropdown');
    const resultsWrapper = root.querySelector('.results');

    //**CODE EXCECUTED ONCE TEXT IS ENTERED ***/
    const onInput = async event => {
        const items = await fetchData(event.target.value);

        //*REMOVES THE DROPDOWN IF NOTHING IS IN THE INPUT BOX**/
        if(!items.length) { 
            dropdown.classList.remove('is-active');
            return;
        }
        //*LOOPING THROUGH THE ITEMS FROM THE API*/
        resultsWrapper.innerHTML = '';
        dropdown.classList.add('is-active');
        for (let item of items){
            const option = document.createElement('a');
            

            //*CREATING A CLASS FOR THE ITEM AND ADDING THE TEXT*/
            option.classList.add('dropdown-item');
            option.innerHTML = renderOption(item);
            //*CLOSES THE DROPDOWN ONCE A OPTION IS CLICKED**/
            option.addEventListener('click', () =>{
                dropdown.classList.remove('is-active');
                input.value = inputValue(item); //*updates the title once option is clicked**/
                onOptionSelect(item);
            });
            //*ADDING THE MOVIE ITEM TO THE DROPDOWN**/
            resultsWrapper.appendChild(option);
        }
    };
    input.addEventListener('input', debounce(onInput));

    //*CLOSES THE DROPDOWN IF THE CLICK IS OUTSIDE THE DROPDOWN**/
    document.addEventListener('click', event => {
        if (!root.contains(event.target)){
            dropdown.classList.remove('is-active');
        }
    });
}