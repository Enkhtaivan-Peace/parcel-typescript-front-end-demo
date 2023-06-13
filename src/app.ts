import  { Header, Menu, Sidebar } from  "./layouts"
import "./styles/app.css"

const menuItems:MenuItems[] = [
        { name: 'Home', href: '/home.html' },
        { name: 'About', href: '/about.html' },
        { name: 'Info', href: '/info.html' },
        { name: 'Contact', href: '/contact.html' },
]
const menu = new Menu('top-menu')
menu.initialize()

const sidebarItems:MenuItems[] = [
    { name: 'form', href: '/form.html' },
    { name: 'buttons', href: '/buttons.html' },
    { name: 'sliders', href: '/sliders.html' },
    { name: 'scrolls', href: '/scrolls.html' },
]
const sidebar = new Sidebar('sidebar')
sidebar.initialize()