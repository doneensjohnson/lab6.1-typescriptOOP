# lab6.1-typescriptOOP

##Critical Thinking

How does TypeScript enforce type safety in this object-oriented program?
TS makes sure variables and properties are entered using the appropriate data input - such as number=number, string=words, boolean=true/false. If the input is not aligned, TS will show an error where content needs to be changed. TS helps to catch errors before runtime. 

How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?
Inheritance allowed for calling previously entered code across products. This limited the amount of additional redundant coding. It helps limit unneccessary errors that can be made.

What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?
Encapsulation helps close in particular data so it is not accessed at incorrect times for improper functions. The modifiers give direction for when and where the methods can be used. This keeps the information secure from changes or accessing without directly calling the function. It also makes the actions run through a series of code so it does not accidentally go down the wrong path prematurely.

If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?
Polymorphism allows me to extend the rules to other classes based on the parent class, so the child and siblings inherit the same features, without having to write every line of code each time.