import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "moment/locale/es"; // Para español
import "react-big-calendar/lib/css/react-big-calendar.css";
import "./App.css"; // Estilos personalizados
import { useState } from "react";

// Configurar moment en español
moment.locale('es');

const localizer = momentLocalizer(moment);

function App() {
  const [events, setEvents] = useState([
    {
      id: 1,
      start: moment("2025-11-05T10:00:00").toDate(),
      end: moment("2025-11-05T11:00:00").toDate(),
      title: "Reunión de trabajo",
    },
    {
      id: 2,
      start: moment("2025-11-06T14:00:00").toDate(),
      end: moment("2025-11-06T15:30:00").toDate(),
      title: "Almuerzo con cliente",
    },
    {
      id: 3,
      start: moment("2025-11-08T09:00:00").toDate(),
      end: moment("2025-11-08T10:00:00").toDate(),
      title: "Presentación",
    },
  ]);

  const [currentDate, setCurrentDate] = useState(new Date(2025, 10, 5)); // Noviembre 5, 2025
  const [currentView, setCurrentView] = useState('month');

  const handleSelectSlot = (slotInfo) => {
    const title = window.prompt('Escribe el nombre del evento:');
    if (title) {
      const newEvent = {
        id: Date.now(),
        title,
        start: slotInfo.start,
        end: slotInfo.end,
      };
      setEvents([...events, newEvent]);
    }
  };

  const handleSelectEvent = (event) => {
    const shouldDelete = window.confirm(
      `Evento: "${event.title}"\n\n¿Quieres eliminar este evento?`
    );
    if (shouldDelete) {
      setEvents(events.filter(e => e.id !== event.id));
    }
  };

  const handleNavigate = (newDate) => {
    console.log('Navegando a:', newDate);
    setCurrentDate(newDate);
  };

  const handleViewChange = (view) => {
    console.log('Cambiando vista a:', view);
    setCurrentView(view);
  };

  console.log("Fecha actual:", currentDate, "Vista actual:", currentView);

  return (
    <div style={{ height: "100vh", padding: "10px" }}>
      <h1 style={{ margin: "0 0 20px 0", color: "#333" }}>Mi Calendario 📅</h1>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: "85vh" }}
        selectable={true}
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        onNavigate={handleNavigate}
        onView={handleViewChange}
        date={currentDate}
        view={currentView}
        views={['month', 'week', 'day', 'agenda']}
        popup={true}
        showMultiDayTimes={true}
        step={30}
        timeslots={2}
        messages={{
          next: "Siguiente",
          previous: "Anterior", 
          today: "Hoy",
          month: "Mes",
          week: "Semana",
          day: "Día",
          agenda: "Agenda",
          date: "Fecha",
          time: "Hora",
          event: "Evento",
          noEventsInRange: "No hay eventos en este período",
          showMore: (total) => `+ Ver más (${total})`
        }}
      />
    </div>
  );
}

export default App;