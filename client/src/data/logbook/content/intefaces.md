When i began learning _C_ i stumpled apon quite and old book by now called "C Interfaces and Implementations" by _David R. Hanson_. The book is a walkthrough on different data structures like linked lists, arenas and much more. However from the first few pages he discusses the importance of Interfaces and its seperation from the implementation. 

Interfaces here not GUI or TUI, but how modules or code communicate. In _C_ and interface is the exposed header files which you want your consumer to use. The implementation how it achives the goal, so this would tratidonally be a source file.

To show an example lets say we have we have a Webscraper where its implementation of _libxml2_. With a _Scrape_html_ function.

```C
// scrape.h
#include <libxml/xpath.h>
typedef void (*Scrape_callback) (xmlXPathContextPtr context);

struct Scrape_instr {
	const char *expr;
	Scrape_callback callback;
};

int Scrape_html (char const *url, struct Scrape_instr instr[], size_t ninstr);
```
At first glance, this seems reasonable. However, there is a problem: anyone using this interface must also know about libxml2, specifically its xmlXPathContextPtr type.

This creates a discrepency between the user and the implementation. If we later decicde to switch to another HTML parser, we cannot replace _libxml2_ as we would have to replace the way our user interacts with the code, and thus break their programs.

This is a strong coubling between the interface and its implementation.

To remedy this, we could introduce our own representation of the operations we want to perform on an HTML document. Rather than exposing libxml2's XPath types, we define an interface that describes what the user wants to extract.

This reperesentaiton of operations is then responsible for translating itself into something the underlying library can use. Meanign have decoubled the interface from the implementation, as the user will never know about lib types.

The example above was written by myself under a bit of a time crunch. I wanted to challenge myself and see what I could come up with. Looking back, it was a small but useful exercise in how easily an implementation can leak into its interface when you're not actively thinking about the separation.

This is one of the reasons I have come to appreciate Test-Driven Development. By writing tests before implementing a solution, I am encouraged to think about how a piece of code should be used before deciding how it should work.

It doesn't guarantee good interfaces, of course. But it does put the interface in front of my mind, rather than letting it become an afterthought.
