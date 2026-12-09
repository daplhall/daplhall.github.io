Object oritented programming as always been a bit of mythcial creature in my head. That we haveclasses and objects which are a special property of language, which only the eldric horrors from the long forgotten age of the 1950 knows the origins of. However when i first stumbled upon `sqllite3`, i went to their website and found to great confusion that it was written in `C` in an object oritentated manor.

As `sqllite3` puts it "[Object-Oriented is a design pattern, not a programming language. You can do object-oriented programming in any language you want, including assembly language. Some languages (ex: C++ or Java) make object-oriented easier. But you can still do object-oriented programming in languages like C"](https://www.sqlite.org/whyc.html#why_isn_t_sqlite_coded_in_an_object_oriented_language_:~:text=language%2E-,Object,C%2E)

This is trivial stuff, and something that would make others say "well duuuuh". However for me, classes and objects, due to the way they are taught, has as mentioned always been its own special category. However, they are just data. Everything is data, from the primitives to adresses to functions. Everything is just data, and data can be passed into routines for consumtion.

So lets try to expand this train of thought with a bit of math and shorthand notation. We start by considering a normal function:
```math
    O = F(I)
```
This here we essentially define an interface, we give an input $I$ into $F$ and get $O$. So if we have a data set, $J$ that is a super set of $I$ ($I \subseteq J$) then we sound in principle be able to do
```math
    O = F(J)
```
How easily this can be achieved in practice depends on the language and its type system. Some languages support this naturally through structural typing, while others require explicit mechanisms such as inheritance, embedding, or pointers to contained structures. In the most basic case, we can simply introduce a transformation function that extracts or converts the relevant data into the required interface

The standard function notation can be written in shorthand as

```math
    I:F:O
```
Here the operator defines what we will call a pipe. A pipe have an input, an output and how we transform input to output, just like a normal function.

A pipe can be chained indefinently as long as the output of a previous link patches the interface, or input of the next

```math
    I:F_1:F_2:F_3...:O
```

So in the case where we eg. need to transform one data type to another we can write

```math
    I:T:F:O
```

Okay now we have nice and simple way of chaining functions together as long as their interfaces match. So lets expand by introducing an object. An object contains 2 elements, a State and a set of Methods:

```math
I = 
    \begin{pmatrix}
        S \\
        M
    \end{pmatrix}
```

Where the State ($S$) and Methods ($M$) can be defined as a set of mutliple elements of different lengths:

```math
    S = 
        \begin{pmatrix}
            x_1 \\
            x_2 \\
            \vdots\\
            x_n
        \end{pmatrix}
,
    M = 
        \begin{pmatrix}
            F_1 \\
            F_2 \\
            \vdots\\
            F_m
        \end{pmatrix}
```
With this we can write an function that modifes the object completely as
```math

    \begin{pmatrix}
        S \\
        M
    \end{pmatrix}
    : F : 
    \begin{pmatrix}
        S' \\
        M'
    \end{pmatrix}
```
For me, this little construction of shorthand notation illustrates that everything is just data that we pass around. It also explains why we add self to methods in Python: we pass the object itself into the function, giving it access to its state and methods.

To make this a little more concrete, let's look at how we could translate a simple Python object into C.

**In Python:**
```python
from dataclasses import dataclass

@dataclass
class PowerOf:
    power: int

    def calculate(self, x: int) -> int:
        return x**self.power

pow4: int = PowerOf(4).calculate(2)
print(f"y = {pow4}")
```
**In C that looks similar to python**
```C
#include <stdio.h>
#include <math.h>
struct PowerOf {
    int power;
    int (*calculate)(struct PowerOf, int x);
};

int calc(struct PowerOf self, int x)
{
    return pow(x, self.power);
}

struct PowerOf PowerOf_create(int power)
{
    return (struct PowerOf){
        .power = power,
        .calculate = calc,
    };
}

int main (int argc, char *argv[]){
    struct PowerOf pow4 = PowerOf_create(4);
    int y = pow4.calculate(pow4, 2);
    printf("y = %d", y);
    return 0;
}
```
**More advanced C example**
```C
#include <math.h>
#include <stdio.h>
#include <stddef.h>
#include <stdlib.h>

typedef void MathObject;

struct PowerOf {
	int power;
	const struct MathVTable *vtable;
};

struct MathVTable{
	int (*calculate)(MathObject *self, int value);
};

int calc(MathObject* self, int x)
{

	struct PowerOf *this = (struct PowerOf*)(self);
	return pow(x, this->power);
}

static const struct MathVTable vtable = {
    .calculate = calc,
};


struct PowerOf * PowerOf_create(int power)
{
	struct PowerOf *self;
	self = calloc(1, sizeof(struct PowerOf));
	if (self == NULL)
		return NULL;

	*self =  (struct PowerOf){
		.power = power,
		.vtable = &vtable,
	};
	return self;
}

int main (int argc, char *argv[]){
    struct PowerOf *pow4 = PowerOf_create(4);
    if (pow4 == NULL)
	    return 1;

    int y = pow4->vtable->calculate(pow4, 2);
    printf("y = %d", y);
    free(pow4);
    return 0;
}
```

Here we achive we achieve essentially the same thing in both languages. In Python, self is passed implicitly when calling a method. In C, we have to pass the struct explicitly.

And with this we can clearly see that OOP is in the end just a way of orgranizing ones code.
