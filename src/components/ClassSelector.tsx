
const ClassSelector = () => {

    const classesName: string[] = [
        "Barbarian",
        "Bard",
        "Cleric",
        "Druid",
        "Fighter",
        "Monk",
        "Paladin",
        "Ranger",
        "Rogue",
        "Sorcerer",
        "Warlock",
        "Wizard"
    ];


    return (
        <>
            <div id="class-selector" class="flex flex-row text-center items-center justify-center">

            <label for="classes">Choose a class: </label>
            <select name="classes" id="classes" class=" text-snow-0 font-bold text-center">
                <optgroup>
                    {classesName.map((className) => (
                        <option value={className.toLowerCase()}>{className}</option>
                    ))}
                </optgroup>
            </select>
            <label for="lvl" class="ml-4">Choose a level: </label>
            <input id="lvl" name="lvl" type="number" min="1" max="20" defaultValue="1" />
            
            </div>

           
          
        </>
    )

};

export default ClassSelector;