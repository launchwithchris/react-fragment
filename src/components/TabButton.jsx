export default function TabButton({children, onSelect, isSelected}) {

    console.log('TABBUTTON COMPONENT EXECUTING');

    function handleClick() {
        console.log(`You clicked on ${children}`);
    }

    return <li><button className={isSelected ? 'active' : undefined} onClick={onSelect}>{children}</button></li>;
}