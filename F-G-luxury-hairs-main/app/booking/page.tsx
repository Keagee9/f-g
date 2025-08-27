import type React from "react"
import type { Services } from "./services"

const BookingPage: React.FC = () => {
  const services: Services[] = [
    {
      id: "crochet-braids",
      name: "Crochet Braids",
      image: "/images/crochet.png",
      duration: "2 hours",
      price: 150,
      description: "Protective styling using crochet method with synthetic or human hair extensions.",
      note: "Hair is not included",
      addOns: [
        {
          id: "other-hair-color",
          name: "Other hair color",
          price: 20,
          duration: 5,
          description:
            "🎨 Professional hair coloring service using premium color products. Choose from a wide range of vibrant colors including ombré, highlights, or solid colors to complement your crochet braids.",
          consultation: {
            required: true,
            note: "Color consultation required to assess hair condition and determine best color options",
          },
          requirements: {
            hairType: ["All hair types"],
            condition: ["Healthy hair recommended", "No recent chemical treatments within 2 weeks"],
          },
        },
        {
          id: "before-after-hours",
          name: "Before & after Hours Appointment",
          price: 80,
          duration: 1,
          description:
            "⏰ Convenient scheduling outside regular business hours. Perfect for busy professionals or special events. Available early morning (before 9 AM) or evening (after 6 PM) appointments.",
          consultation: {
            required: false,
            note: "Subject to stylist availability",
          },
          requirements: {
            advance: "48-hour advance booking required",
            deposit: "Full service deposit required",
          },
        },
      ],
    },
    // Other services can be added here
  ]

  return (
    <div>
      <h1>Booking Page</h1>
      <ul>
        {services.map((service) => (
          <li key={service.id}>
            <h2>{service.name}</h2>
            <img src={service.image || "/placeholder.svg"} alt={service.name} />
            <p>Duration: {service.duration}</p>
            <p>Price: ${service.price}</p>
            <p>{service.description}</p>
            <p>Note: {service.note}</p>
            <h3>Add-Ons</h3>
            <ul>
              {service.addOns.map((addOn) => (
                <li key={addOn.id}>
                  <h4>{addOn.name}</h4>
                  <p>Price: ${addOn.price}</p>
                  <p>Duration: {addOn.duration} minutes</p>
                  <p>{addOn.description}</p>
                  <p>Consultation Required: {addOn.consultation.required ? "Yes" : "No"}</p>
                  <p>{addOn.consultation.note}</p>
                  <h5>Requirements</h5>
                  <ul>
                    {addOn.requirements.hairType.map((type) => (
                      <li key={type}>{type}</li>
                    ))}
                    {addOn.requirements.condition.map((condition) => (
                      <li key={condition}>{condition}</li>
                    ))}
                    {addOn.requirements.advance && <li>{addOn.requirements.advance}</li>}
                    {addOn.requirements.deposit && <li>{addOn.requirements.deposit}</li>}
                  </ul>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BookingPage
