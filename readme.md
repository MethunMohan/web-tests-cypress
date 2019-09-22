# web-tests-cypress
This project is written in Javascript using Cypress and Applitools eyes.

## Task Given

* Develop a set of tests to check whether Fly Buys works following a new software release
* Assume that the website at FlyBuys.co.nz is correct and write tests that check we have like-for-like
functionality with the next release.

*Hints*

* What would be your highest priority tests?
* How might you ensure non-programmers can find out what is tested?
* Are there any frameworks you would use? Why? 

> I hope solution below would answer these questions.

## Soulution:

### **What**
Flybuys website has a lot of features. Since I can't write tests for all of them at this point of time, for the sake of this assignment I have decided to write some GUI Automated Tests for below pages, 

* **Login** - *I did create a dummy user with a disposable email. But I was not able to login. I did not want create more junk users so I have ignored login scenarios*
* **Register** - *Only flow till Options page is included. Again did not want to create more junk users*
* **Basic visual validations of main pages**

> These are my highest priority tests.

### **How**

I have choosen to use **[Cypress](https://www.cypress.io/)** to write these tests. I have also used **[Applitools Eyes](https://applitools.com/cypress)** for Visual Testing

### **Why**

 #### Cypress

* Cypress is a next generation front end testing tool built for the modern web.
* Cypress makes it simple to , 
    - Set up tests
    - Write tests
    - Run tests 
    - Debug tests

Cypress is most often compared to Selenium; however Cypress is both fundamentally and architecturally different. Cypress is not constrained by the same restrictions as Selenium.

> [more info here](https://docs.cypress.io/guides/overview/why-cypress.html#In-a-nutshell)

#### Applitools Eyes

* It is a AI-powered visual validation tool which can be easity hooked  into  existing Cypress test scripts.

> [more info here](https://applitools.com/features#visual-ai)

## Set Up Your Development Environment

## System requirements

Cypress is a desktop application that is installed on your computer. The desktop application supports these operating systems:

* macOS 10.9 and above (64-bit only)
* Linux Ubuntu 12.04 and above, Fedora 21 and Debian 8 (64-bit only)
* Windows 7 and above

> [more info here](https://docs.cypress.io/guides/getting-started/installing-cypress.html#System-requirements)

## Install Node

## OSX
Using [a package](http://nodejs.org/#download)

> Simply [download Macintosh Installer](http://nodejs.org/#download).

Using [homebrew](https://github.com/mxcl/homebrew):

    brew install node

**Warning:** brew installs are known to be buggy

Using [macports](http://www.macports.org/):

    port install nodejs  

## Windows

Using [a package](http://nodejs.org/#download)

> Simply [download Windows Installer](http://nodejs.org/#download).

Using [chocolatey](http://chocolatey.org) to install [Node](http://chocolatey.org/packages/nodejs):  

    cinst nodejs  

or for [full install with NPM](http://chocolatey.org/packages/nodejs.install):  

    cinst nodejs.install

## Clone and get started

Follow the below steps in order using a Terminal or Command prompt.

1. **`cd`** - navigate to a path you want to clone this framework e.g.`" Windows: cd C:\ "` or `"MAC: 'cd /Users/{username}/'"`

2. **`mkdir automation`**  -  create a new directory with name automation

3. **`cd automation`** - navigate to the folder named automation 

4. **`git init`** - initialise empty git repo
5. **`git clone https://github.com/methun91/web-tests-cypress.git`** - Clone this repository.
6. **`cd web-tests-cypress`** 
7. **`npm install`** - get all locally required dependencies under node_modules

> You would need to register as a free user on [Applitools website](https://applitools.com/users/login) to view the visual test results. Once you register and login you can find the `APPLITOOLS_API_KEY` from My API key option. But for this assignment I dont want to complicate things.
> [Login here](https://eyes.applitools.com/?accountId=_OCJOMUApEelKV7PznnJHA%7e%7e&userName=jici%40itfast.net&source=&) with password "Flubuys@2019". Secrets in git are bad, I am deliberatly doing this to make it easy for you.

8. Set the `APPLITOOLS_API_KEY` environment variable on your computer to value `7LpHgSRrtiiAdH5fg6mkDFhmdilvabMF0Di4ORlu3tc110` 

For Mac and Linux terminals: `export APPLITOOLS_API_KEY=APPLITOOLS_API_KEY_VALUE` 
For Windows command prompt: `set APPLITOOLS_API_KEY=APPLITOOLS_API_KEY_VALUE` 
For Windows PowerShell: `set-Variable -Name "APPLITOOLS_API_KEY" -Value "APPLITOOLS_API_KEY_VALUE"` 

9. **`npm run e2e`** to run all the tests. You will see the tests running in chrome and the logs appearing in the console. 

## Results

* Screenshots will be automatically appearing under the `screenshot` directory if something goes wrong.
* Cypress can also produce vedios if you are using electron browser instead of chrome.
* Html reports will be generated in the folder `mochawesome-report`

### Visual test reports
* Login into applitools website using the details in step 7

*Note:*

* By default *Applitools eyes* is disabled. You can enable it by changing the value of `eyes.isDisabled` to `false` in the `cypress.json` file

 * If you want to open cypress use `cypress open`