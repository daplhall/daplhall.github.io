My background is in computaitonal physics, with a heavy focus on numerical methods and computer simulation. Sadly my carrer has drawn me away from this exited field, as i have become a normal developer.However i have a strong desire to return, i want to create a 3D fluid simulation with both the Finite Volume Method, Finite Element Method and Smooth Particle Dynamcis.

At home i have a Desktop that i use for video games. However i prefer writing code from my laptop, as i can then mentally divide when i play games and when i code. However i want to potentially use the GPU for my return to computer simulations and as such i will have to write code on it....... or do i?

This is where my motation for turning my pc into a compute node comes from. There are extra resources i dont have on my laptop that are ripe for the picking. I furhtere have wanted for a long time a CI/CD machine that i could selfhost pipelines on, soooo why not just use my desktop now that i have a laptop? What a brilliant idea!

There are several services i want

1. Self hosting AI (as it is sadly not going away so i will have to learn and adapt without eroding my capabilites)
2. Use CI/CD to ensure the quality of my code.
    - Selfhosted Gitea
    - CI = Run test, [Sysdig?], [SonarCube?]
    - CD = Upload to github
3. Build and run from gitea repo url. Basiclly i sent over an API the gitea repo i want to run. eg.
    `curl -d '{repo: <repo name>}' -X POST <HomeURL>/run`

I here placed a requirement for these 3 servies to be muturally exlusive, Meaning if the AI is running then i can't run GPU jobs etc. 

To achive this i decided on using slurm. Furhtere more i used my raspberry pi 5 as a reverse proxy. It hosts the SlurmCTL and acts an api hub, such that i have a one stop access to all my servies.


