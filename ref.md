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

### Signals :

- Signal() - Writable
- Computed - Read only; based upon the existing signals
- Effects - function that gets executed everytime whenever the signal inside it changes the value

### Nested Component Communication

- Parent to Child : input() + Property Binding
- Child to Parent : output() + Event Binding

### Content Projection

- ng-content; select attribute

### Component Life Cycle

- ngOnChanges
- ngOnInit
- ngDoCheck
- ngAfterContentInit
- ngAfterContentChecked
- ngAfterViewInit
- ngAfterViewChecked
- ngOnDestroy

### Directives

- Marker on the UI
- Attribute : changes the appearence of the host
  > ngStyle
  > ngClass
- Structural : change in the template

  > ngIf / @if
  > ngFor / @for
  > ngSwitch / @switch

- @HostBinding()
- @HostListener()
- ElementRef
- Renderer2

- ng g d path/to/directive

### Atomic Design Principle

- Atom : smallest unit; eg. button, input field
- Molecule: combo of atoms; eg. search bar-> one input field with button
- Organism: combo of molecule; eg. form
- Template: combo of organism; eg. Main navigation Bar
- Page : a complete page

#### Custom Structural Directive

- TemplateRef : <ng-template>
- ViewContainerRef : placeholder for templates
  > createEnbeddedView()
  > clear()

### Pipes : format the UI

- Built-in
- Custom Pipes

### Forms

- Template Driven
  > ngForm Object
  > ngModel
  > HTML5 validation
- Reactive Form / Model Driven
  > FormControl, FormGroup, FormBuilder, FormArray
  > Validation on models
  > Angular Validators
- Signal Form : v21

#### Form and Form Control - States and Classes

- touched / untouched
- dirty / pristine
- valid / invalid

### RxJS

#### Promises

- Always asynchronous
- One shot
- Eagerly executed
- Can not be cancelled
- Does not support any operators

#### Observables

- unicasted : single execution path
- Cold (by default)
- both sync and async
- are series of event
- Lazily executed
- are cancelable
- Powerful operators

#### Subjects :

- multi-casted: Multiple subscribers gets latest value
- Hot Observables
- Both Observable as well as Observer

##### Types of Subject

- BehaviourSubject : starts with seed value / last emitted value
- ReplaySubject : replays last 'n' emission
- AsyncSubject : supply last emitted value upon completion

### Services

#### DI Modifiers

- SkipSelf : dont search injector token in self component
- Host : only search injector token till the parent component
- Optional : Dependency is optional; does not throw Null injector error if token is NOT found in the hierarchy
- Self : only search the self componet for injector token

### HTTP Calls

#### JSON Server Installation

> [sudo] npm install json-server@0.17.4 -g
> json-server -v
> json-server --watch db.json

## Interceptors

- ng generate interceptor interceptors/logger --project=customer

## Routing & SPA

## Signal Form

- Courses Service : get and post courses
- Courses Component : display all courses
- CourseDetail Component : display the course details

{
"id": "c001",
"title": "Awesome Angular",
"duration": 40
},
{
"id": "c002",
"title": "Refresh React",
"duration": 32
}
