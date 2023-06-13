class NavMenu {
    private menuItems: HTMLLIElement[];
    private menuId: string;

    constructor(menuId: string) {
        this.menuId = menuId;
        this.menuItems = Array.from(document.querySelectorAll(`#${menuId} li`));
    }

    private setActiveMenuItem(menuItem: HTMLLIElement) : void {
        this.menuItems.forEach( item => item.classList.remove('active'))
        menuItem.classList.add('active')
    }

    private onClick(event:MouseEvent):void {
        const menuItem = event.target as HTMLLIElement;
        this.setActiveMenuItem(menuItem)
    }

    private onRoute(  ):void {

    }

    public initialize():void {
        this.menuItems.forEach( menuItem => {
            menuItem.addEventListener('click', this.onClick.bind(this))
        })
    }
}
export default NavMenu