/////////////////////////////////////////////////////////////////////////
//
//   TYPES

type DeliveryMethod = "pickup" | "courier"

interface Order
{
    name: string
    price: number
    count: number
    delivery: DeliveryMethod
    urgent: boolean
}

interface calculateOrderFuncResult
{
    pre_total: number
    delivery_cost: number
    urgent_cost: number
    total: number
}

/////////////////////////////////////////////////////////////////////////
//
//   FUNCTIONS

function calculateOrder(order : Order): calculateOrderFuncResult
{
    let pre_total: number = order.price * order.count
    let delivery_cost: number = order.delivery === "pickup" ? 0 : 300
    let urgent_cost: number = order.urgent ? 500 : 0
    let total: number = pre_total+delivery_cost+urgent_cost

    return {pre_total: pre_total,
            delivery_cost: delivery_cost,
            urgent_cost: urgent_cost,
            total: total}
}

function validateOrder(order: Order): string | null
{
    const numCheck = (n:number):boolean => { return isNaN(n) || !isFinite(n) || n <= 0}
    let errors: string[] = []
    if (numCheck(order.count)) errors.push("количество должно быть целым числом больше 0")
    if (numCheck(order.price)) errors.push("цена должна быть неотрицательным конечным числом")

    return errors.length > 0 ? errors.join("; ") : null
}

function printOrder(order: Order): void
{
    const error = validateOrder(order)
    if (error !== null)
    {
        console.log(`Ошибка заказа «${order.name}»: ${error}`)
    }
    else
    {
        const order_calc = calculateOrder(order)
        console.log(`${order.name} | подытог: ${order_calc.pre_total} | доставка: ${order_calc.delivery_cost} | срочность: ${order_calc.urgent_cost} | итого: ${ order_calc.total }`)
    }
}

/////////////////////////////////////////////////////////////////////////
//
//   MAIN


const all_orders : Order[] = [
    {name: "Набор стикеров",price: 250 , count: 4, delivery: "pickup" , urgent: false},
    {name: "Футболка"      ,price: 1200, count: 2, delivery: "courier", urgent: true },
    {name: "Значок"        ,price: 150 , count: 0, delivery: "pickup" , urgent: false},
    {name: "Плакат"        ,price: -100, count: 1, delivery: "courier", urgent: false}
]

for (const order of all_orders)
{
    printOrder(order)
}

const T: DeliveryMethod = "post"
