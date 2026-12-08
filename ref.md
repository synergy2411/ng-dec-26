# What is JavaScript?

- Client side as well as server side App
- Manipulate the DOM
- Async Programming
- Single threaded
- ECMA Script (ES6/ES2015)
- Promises / Callbacks
- Cross Platform / Browser
- High level
- Dynamic

MEAN : MongoDB, Express, Angular, Node
MERN : MongoDB, Express, React, Node

## Other Libraries and JavaScript Frameworks

- AngularJS : v1.x; Library
- Angular : Latest Framework; DOM manipulation; Template Syntax; XHR Calls; Form Validation; SPA; State Management etc
- Next : Server side framework for React Apps
- jQuery : DOM Manipulation; Animation, AJAX
- React : Small; Library; 35-40kb; Virtual DOM; Component; Props, State, Diffing Algo, Reconciliation etc
- React Native : Mobile and hybrid apps
- NuxtJS : Framework based on VueJS
- knockoutJS : 2 way data binding; MVVM Pattern
- BackboneJS: client side MVC Pattern
- PolymerJS : Rich web component
- Stencil: framework; VDOM, Components
- VueJS : Progressive framework; 'Evan You'

# Angular

### Angular CLI Tool installation

- [sudo] npm install -g @angular/cli@21
- [sudo] npm uninstall -g @angular/cli@21
- ng version

#### Angular Workspace Command

- ng new <workspane-name> --no-create-application
- cd <workspace-name>
- ng generate application <app-name-1>
- ng generate application <app-name-2>
- ng generate library <lib-name-1>
- ng generate library <lib-name-2>
- ng serve

#### Angular Single Application

- ng new <app-name>

#### Generating Angular Building Blocks

- ng generate component path/to/component
- ng g c demo/signal --project=customer

### Sematic Versioning (semver.org)

- 1.2.3
  Major : adding new feature which are NOT backward compatible
  Minor : adding new feature which are backward compatible
  Patch : bug fixes and improvements

^ : Minor version
~ : patch version

#### View Encapsulation -

- Emulated (Default) : Global and Local CSS both will apply; Local Style will get preference over global ones.
- Shadow DOM : Only Local styles will be applied. Global Styles will NOT provide effect on component template.
- None : Component style will affect other component template

Comp A - ShadowDOM : None will affect the template of comp A

Comp B - None

### Bootstrap installation

- npm install bootstrap@5

ZoneJS

### Signals : Writable, Computed, Effects

### Nested Component Communication

### Component Life Cycle

### Directives
