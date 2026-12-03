import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Calendar,
  Clock,
  FileText,
  Bell,
  Download,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

export function CitizenDashboard() {
  const appointments = [
    {
      id: 1,
      service: "Reînnoire Carte de Identitate",
      date: "15 Iunie 2026",
      time: "10:30",
      location: "Primăria Sector 1",
      status: "confirmed",
    },
    {
      id: 2,
      service: "Depunere Cerere Pașaport",
      date: "20 Iunie 2026",
      time: "14:00",
      location: "Serviciul Public Comunitar",
      status: "confirmed",
    },
  ];

  const requests = [
    {
      id: 1,
      title: "Certificat de Naștere",
      status: "processing",
      date: "5 Iunie 2026",
      stage: "În procesare",
      progress: 60,
    },
    {
      id: 2,
      title: "Certificat Fiscal",
      status: "ready",
      date: "2 Iunie 2026",
      stage: "Gata de ridicare",
      progress: 100,
    },
    {
      id: 3,
      title: "Autorizație Construcție",
      status: "pending",
      date: "1 Iunie 2026",
      stage: "Verificare documente",
      progress: 30,
    },
  ];

  const notifications = [
    {
      id: 1,
      title: "Documentul tău este gata",
      message: "Certificatul fiscal poate fi ridicat de la ghișeu",
      time: "Acum 2 ore",
      type: "success",
      unread: true,
    },
    {
      id: 2,
      title: "Programare confirmată",
      message: "Programarea pentru 15 Iunie la 10:30 a fost confirmată",
      time: "Ieri",
      type: "info",
      unread: true,
    },
    {
      id: 3,
      title: "Plată efectuată cu succes",
      message: "Plata taxei de gunoi a fost procesată cu succes",
      time: "Acum 3 zile",
      type: "success",
      unread: false,
    },
  ];

  const documents = [
    {
      id: 1,
      title: "Certificat Fiscal 2026",
      type: "PDF",
      size: "245 KB",
      date: "2 Iunie 2026",
    },
    {
      id: 2,
      title: "Dovadă Plată Taxe Locale",
      type: "PDF",
      size: "128 KB",
      date: "28 Mai 2026",
    },
    {
      id: 3,
      title: "Extras Cont Plăți",
      type: "PDF",
      size: "89 KB",
      date: "15 Mai 2026",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Contul Tău de Cetățean
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-3">
            Gestionează toate serviciile, programările și documentele într-un singur loc
          </p>
          <p className="text-xs font-medium text-blue-700 mb-6">Previzualizare demonstrativă · Toate înregistrările sunt fictive</p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            Accesează Panoul Meu
          </Button>
        </div>

        {/* Dashboard Preview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12">
          {/* Programările Mele */}
          <Card className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Programările Mele
                  </h3>
                </div>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                  {appointments.length} active
                </Badge>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="p-4 rounded-xl border border-gray-200 hover:border-blue-200 hover:shadow-md transition-all bg-white"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-semibold text-gray-900">
                        {appointment.service}
                      </h4>
                      <Badge className="bg-green-100 text-green-700 border-green-200">
                        Confirmat
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        {appointment.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        Ora {appointment.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 text-gray-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        {appointment.location}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="ghost"
                className="w-full mt-4 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              >
                Vezi toate programările
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>

          {/* Cereri în Procesare */}
          <Card className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Cereri în Procesare
                  </h3>
                </div>
                <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                  {requests.length} cereri
                </Badge>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {requests.map((request) => (
                  <div
                    key={request.id}
                    className="p-4 rounded-xl border border-gray-200 hover:border-purple-200 hover:shadow-md transition-all bg-white"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-semibold text-gray-900">
                        {request.title}
                      </h4>
                      {request.status === "ready" && (
                        <Badge className="bg-green-100 text-green-700 border-green-200 flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          Gata
                        </Badge>
                      )}
                      {request.status === "processing" && (
                        <Badge className="bg-blue-100 text-blue-700 border-blue-200 flex items-center gap-1">
                          <Loader2 className="h-3 w-3 animate-spin" />
                          Procesare
                        </Badge>
                      )}
                      {request.status === "pending" && (
                        <Badge className="bg-amber-100 text-amber-700 border-amber-200 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" />
                          Așteptare
                        </Badge>
                      )}
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">{request.stage}</span>
                        <span className="text-gray-900 font-medium">
                          {request.progress}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            request.status === "ready"
                              ? "bg-green-500"
                              : request.status === "processing"
                              ? "bg-blue-500"
                              : "bg-amber-500"
                          }`}
                          style={{ width: `${request.progress}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500">
                        Trimis la {request.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="ghost"
                className="w-full mt-4 text-purple-600 hover:text-purple-700 hover:bg-purple-50"
              >
                Vezi toate cererile
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>

          {/* Notificări */}
          <Card className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-orange-50 to-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center">
                    <Bell className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Notificări
                  </h3>
                </div>
                <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                  2 noi
                </Badge>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 rounded-xl border transition-all ${
                      notification.unread
                        ? "bg-blue-50/50 border-blue-200 hover:bg-blue-50"
                        : "bg-white border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex gap-3">
                      {notification.unread && (
                        <div className="flex-shrink-0 w-2 h-2 rounded-full bg-blue-600 mt-2"></div>
                      )}
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">
                          {notification.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="ghost"
                className="w-full mt-4 text-orange-600 hover:text-orange-700 hover:bg-orange-50"
              >
                Vezi toate notificările
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>

          {/* Documente Disponibile */}
          <Card className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center">
                    <Download className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Documente Disponibile
                  </h3>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  {documents.length} fișiere
                </Badge>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {documents.map((document) => (
                  <div
                    key={document.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-green-200 hover:shadow-md transition-all bg-white group"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-5 w-5 text-red-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 truncate">
                          {document.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>{document.type}</span>
                          <span>•</span>
                          <span>{document.size}</span>
                          <span>•</span>
                          <span>{document.date}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <Button
                variant="ghost"
                className="w-full mt-4 text-green-600 hover:text-green-700 hover:bg-green-50"
              >
                Vezi toate documentele
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
