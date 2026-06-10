import logo from './logo.svg';
import './App.css';

function App() {
  return (
  <body>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <header>
      <nav>
        <img src='https://static.themenate.net/elstar/img/logo/logo-dark-full.png'></img>
       

        <ul>
          <li><a>Features</a></li>
          <li><a>Demos</a></li>
          <li><a>Components</a></li>
          <li><a>Documentation</a></li>
          <li><a><i class="fa-solid fa-sun"></i></a></li>
        </ul>
      </nav>
      <div className='hero'>
    <div className='pre'>
<h1>Mordern admin UI kit built with React & Tailwind</h1>
    <p>Elstar has a complete set of UI components crafted with Tailwind & Typescript that fulfilled most of the use case which allows you to kickstart any project, saving up thousands of hours!</p>
   
   <div className='group'>

    <button className='btn btn1 '>Preview</button>
    <button className='btn btn2'>Get this template</button>
   </div>

</div>

    <div className='side image'>
    <img src='https://static.themenate.net/elstar/img/demo-img.png'></img>
    </div>
      </div>

    </header>

    <section className='features'> 
    <div className='title'>

    <h1 className='title-h1'>Amazing Features</h1>
    <p className='title-p'>Elstar is feature rich, yet not overly complex and easily extensible, it comes with</p>
    <p className='title-p'>everything developers have been looking for.</p>
    </div>
    

    <div className='cards'>
    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/react.png'></img>
      <h2 className='card-h'>Latest React</h2>
      <p className='card-p'>Elstar built with latest version of react (v18) & Create React App without build setup configuration</p>
    </div>

    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/tailwind.png'></img>
      <h2 className='card-h'>Tailwind</h2>
      <p className='card-p'>Tailwind CSS is a first-utility framework that allow developers build a unique User Interface</p>
    </div>
    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/hook.png'></img>
      <h2 className='card-h'>React Hooks</h2>
      <p className='card-p'>All component written in functional way that let you to use state or other React lifecycle without a class</p>
    </div>
    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/dark-mode.png'></img>
      <h2 className='card-h'>Dark Mode</h2>
      <p className='card-p'>Elstar provide dark & light mode selection, every single piece of UI was adaptable with dark mode</p>
    </div>


<div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/localization.png'></img>
      <h2 className='card-h'>Localization</h2>
      <p className='card-p'>Elstar support multi language & able you to create your personalized apps in your language  </p>
    </div>
    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/redux-toolkit.png'></img>
      <h2 className='card-h'>Redux Toolkit</h2>
      <p className='card-p'>Redux toolkit make state management easier to maintain & less boilerplate compare with just Redux</p>
    </div>
    
    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/colors.png'></img>
      <h2 className='card-h'>Colors Options</h2>
      <p className='card-p'>Unlimited color options allows you to set your application color as per your branding</p>
    </div>
    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/layout.png'></img>
      <h2 className='card-h'>Various Layout</h2>
      <p className='card-p'>Elstar has various option of layouts & allow you to set different layouts for different routes</p>
    </div>


    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/typescript.png'></img>
      <h2 className='card-h'>TypeScript</h2>
      <p className='card-p'>Elstar written in Typescript, allowing you to write type-safe and scalable code.</p>
    </div>
    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/vite.png'></img>
      <h2 className='card-h'>Vite</h2>
      <p className='card-p'>Elstar is built using Vite, a fast and efficient build tool for modern web applications.</p>
    </div>

    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/config.png'></img>
      <h2 className='card-h'>Configurable Structure</h2>
      <p className='card-p'>We offers a configurable structure that allows you to easily customize and organize your project.</p>
    </div>
    <div className='card'>
      <img src='https://static.themenate.net/elstar/img/thumbs/practical.png'></img>
      <h2 className='card-h'>Practical Demo</h2>
      <p className='card-p'>Unlike others template, all demo pages in Elstar not just a UI demo, it included real cases implementation</p>
    </div>

    </div>

    </section >



    <section className='layout'>
      <h1>Ready-to-use page layouts</h1>
      <p>Every page in Elstar applied a pre-built layout, which makes it very easy to switch individual page designs or create a new page. It is possible to keep your pages consistent across your application or to use different layouts for different routes.</p>


    <div className='page'>
<div className='manage'>

<div className='modern'>
    <h2 className='first'>Modern</h2>
    <p>Well-structured layout with visual hierarchy of navigation bars showing content area</p>
</div >
<div className='modern'>
    <h2>Classic</h2>
    <p>Typical dashboard layout, composed of side navigation and a dim content area which makes widget within visible at a glance</p>
</div >
<div className='modern'>
    <h2>Stacked Side</h2>
    <p>Also has a side navigation & content area layout, but it has layered side navigation, its suiltable for app with complex navigation structure</p>
</div >
<div className='modern'>
    <h2>Simple</h2>
    <p>This layout vertically composition by a horizantal navigation & content area with limited width</p>
</div >
<div className='modern'>
    <h2>Decked</h2>
    <p>Has the same structure as simple layout, but with an additional layer on navigation to accommodate more content</p>
</div >
</div>


<div className='ui'>
  <img src='https://static.themenate.net/elstar/img/layouts/modern-light.png'></img>

</div>

    </div>
    
    </section>

    <section className='demos'>

<div className='title'>

    <h1 className='title-h1'>Outstanding Demos</h1>
    <p className='title-p'>Check out our wide variety application examples.</p>

    </div>

    <div className='car'>


<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/project-dashboard-light.jpg'></img>
  <h3 className='project'>Project - Dashboard</h3>
</div>
<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/project-list-light.jpg'></img>
  <h3 className='project'>Project - Project List</h3>
</div>
<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/project-scrum-board-light.jpg'></img>
  <h3 className='project'>Project - Scrum Board</h3>
</div>
<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/project-issue-light.jpg'></img>
  <h3 className='project'>Project - Issue</h3>
</div>



<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/crm-dashboard-light.jpg'></img>
  <h3 className='project'>CRM - Dashboard</h3>
</div>
<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/crm-calendar-light.jpg'></img>
  <h3 className='project'>CRM - Calendar</h3>
</div>
<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/crm-customers-light.jpg'></img>
  <h3 className='project'>CRM - Customers</h3>
</div>
<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/crm-customer-detail-light.jpg'></img>
  <h3 className='project'>CRM - Customer Details</h3>
</div>



<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/sales-dashboard-light.jpg'></img>
  <h3 className='project'>Sales - Dashboard</h3>
</div>
<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/sales-product-list-light.jpg'></img>
  <h3 className='project'>Sales - Product List</h3>
</div>
<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/sales-product-edit-light.jpg'></img>
  <h3 className='project'>Sales - Product Edit</h3>
</div>
<div className='cars'>
  <img src='https://static.themenate.net/elstar/img/demo/crm-mail-light.jpg'></img>
  <h3 className='project'>CRM - Mail</h3>
</div>



    </div>



    </section>

    <section className='op'>
      <div className='title'>

    <h1 className='title-h1'>Prebuilt Component</h1>
    <p className='title-p'>Tailwind is a very popular CSS framework, but there is no better react adapted component</p>
    <p className='title-p'>library on the web, however, this problem is solved here, Elstar provides many full-featured</p>
    <p className='title-p'>base UI components that can cover most front-end development use cases.</p>
    </div>


    <div className='btnn-group'>

<div className='btnn'>
<i  class="fa-solid fa-spinner"></i>
<span>spiner</span>
</div>


<div className='btnn'>
<i class="fa-solid fa-user"></i>
<span>Avatar</span>
</div>
<div className='btnn'>
<i class="fa-solid fa-bars"></i>
<span>Menu</span>
</div>
<div className='btnn'>
<i class="fa-solid fa-tag"></i>
<span>tag</span>
</div>
<div className='btnn'>
<i  class="fa-solid fa-spinner"></i>
<span>spiner</span>
</div>


<div className='btnn'>
<i class="fa-solid fa-user"></i>
<span>Avatar</span>
</div>
<div className='btnn'>
<i class="fa-solid fa-bars"></i>
<span>Menu</span>
</div>
<div className='btnn'>
<i class="fa-solid fa-tag"></i>
<span>tag</span>
</div>
<div className='btnn'>
<i  class="fa-solid fa-spinner"></i>
<span>spiner</span>
</div>


<div className='btnn'>
<i class="fa-solid fa-user"></i>
<span>Avatar</span>
</div>
<div className='btnn'>
<i class="fa-solid fa-bars"></i>
<span>Menu</span>
</div>
<div className='btnn'>
<i class="fa-solid fa-tag"></i>
<span>tag</span>
</div>
    </div>


    </section>

    <div className='get'>

    <div className='started'>
      <h1>Get started with Elstar</h1>
      <p>Elstar is a professional template to build professional applications.</p>
      <p>Kickstart any project, save thousands of hours, and level up as a developer.</p>

    </div>

    <div className='elt'>
    <button className='yt'>Preview Demo</button>
    <button className='lt'>Buy now</button>
    </div>



    </div>
<div><hr></hr></div>
<footer>
  <img src='https://static.themenate.net/elstar/img/logo/logo-light-full.png'></img>
  <p>Copyright © 2026 Theme_Nate. All rights reserved.</p>
</footer>
  </body>
  );
}

export default App;
