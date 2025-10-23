class autor
{
    name
    #pen_name
    #popular_work
    #is_live
    #native_language
    #work = []
    constructor(name,pen_name,popular_work,is_live,native_language)
    {
        this.name = name
        this.#pen_name = pen_name
        this.#popular_work = popular_work
        this.#is_live = is_live
        this.#native_language = native_language
    }
    get name()
    {return this.name}
    get pen_name()
    {return this.#pen_name}
    get popular_work()
    {return this.#popular_work}
    get is_live()
    {return this.#is_live}
    get native_language()
    {return this.#native_language}
    get work()
    {return this.#work}

    set name(value)
    {this.name = value}
    set pen_name(value)
    {this.#pen_name = value}
    set popular_work(value)
    {this.#popular_work = value}
    set is_live(value)
    {this.#is_live = value}
    set native_language(value)
    {this.#native_language = value }

    Show()
    {
        console.log(this.name)
        console.log(this.pen_name)
        console.log(this.popular_work)
        if (this.is_live)
        { 
            console.log("ЖИвь")
         }
        else
        { 
            console.log("не живь")
        }
        console.log(this.is_live)
        console.log(this.native_language)
    }
    delete() 
    {
        this.name = null;
        this.#pen_name = null;
        this.#popular_work = null;
        this.#is_live = null;
        this.#native_language = null;
        this.#work = []
    }
    copy()
    {
        return this
    }
    static clone(person)
    {
        let clone = new autor(
            person.name,
            person.pen_name,
            person.popular_work,
            person.is_live,
            person.native_language
        )
        clone.#work = [...person.work]
        return clone;
    }
    #publik_work(title) 
    {
        this.#work.push(title);
    }
    add_work(title) 
    {
        if (Array.isArray(title)) 
        {
            title.forEach(t => this.#publik_work(t));
        } 
        else
        {
            this.#publik_work(title);
        }
    }
    show_work() 
    { console.log("Работы:", this.#work.join(" | ")); }
}
export default autor
// pisatel = new autor("sigizmond","sig","black ice",true,"England")
// pisatel.Show()
// forograph = new autor("Glep","Glay","Mountponarama",false,"NOne")
// pisatel1 = pisatel.copy()
// forograph.name="artur"
// forograph.add_work(["foto1","foto2"])
// forograph.add_work("foto3")
// forograph.Show()
// forograph.show_work() 
// pisatel2 = autor.clone(pisatel)
// pisatel2.Show()
// console.log(pisatel1===pisatel)
// console.log(pisatel2==pisatel)

// pisatel.delete()
// pisatel = null