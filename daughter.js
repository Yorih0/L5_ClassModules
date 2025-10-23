import autor from './mother.js'
class yotube_creator extends autor
{
    #number_of_views_per_year
    constructor(name,pen_name,popular_work,is_live,native_language,number_of_views_per_year)
    {
        super(name,pen_name,popular_work,is_live,native_language)
        this.#number_of_views_per_year = number_of_views_per_year
    }
    get number_of_views_per_year()
    {return this.#number_of_views_per_year}

    set number_of_views_per_year(value)
    {this.#number_of_views_per_year = value}

    Show()
    {
        super.Show()
        console.log(this.#number_of_views_per_year)
    }
    delete() 
    {
        super.delete()
        this.#number_of_views_per_year = null
    }
    static clone(person)
    {
        let clone = super.clone(person)
        clone.number_of_views_per_year = person.number_of_views_per_year;
        return clone
    }
}
export default yotube_creator
// let yotube_creator1 =new yotube_creator()
// yotube_creator1.Show() 
// let bloger = yotube_creator.clone(yotube_creator1)
// bloger.Show()