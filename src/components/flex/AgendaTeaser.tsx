"use client";

import { Clock, MapPin } from "lucide-react";
import Image from "next/image";
import RichText from "./RichText";

interface AgendaTeaserProps {
  blok: {
    _uid: string;
    name?: string;
    date?: string;
    location?: string;
    locationAddress?: any;
    openingTime?: any;
    image?: {
      filename?: string;
      alt?: string;
    };
  };
}

const AgendaTeaser = ({ blok }: AgendaTeaserProps) => {
  // Parse date and time from "2025-12-18 20:00" format
  const parseDateTime = (dateString: string) => {
    if (!dateString) return { date: "", time: "" };
    const [date, time] = dateString.split(" ");
    return { date, time };
  };

  const { date: dateOnly, time } = parseDateTime(blok.date || "");
  const dateObj = dateOnly ? new Date(dateOnly) : null;
  const day = dateObj
    ? dateObj.toLocaleDateString("nl-NL", { day: "numeric" })
    : "";
  const month = dateObj
    ? dateObj.toLocaleDateString("nl-NL", { month: "short" }).replace(".", "")
    : "";
  const weekday = dateObj
    ? dateObj.toLocaleDateString("nl-NL", { weekday: "long" })
    : "";

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex items-stretch gap-0">
      {dateObj && (
        <div className="bg-primary text-white flex flex-col items-center justify-center px-6 py-6 shrink-0 w-24">
          <span className="text-3xl font-bold leading-none">{day}</span>
          <span className="text-sm uppercase tracking-wide mt-1">
            {month}
          </span>
        </div>
      )}

      {blok.image?.filename && (
        <div className="relative w-28 shrink-0 hidden sm:block">
          <Image
            src={blok.image.filename}
            alt={blok.image.alt || blok.name || "Event image"}
            fill
            className="object-cover"
          />
        </div>
      )}

      <div className="p-6 flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
          <h2 className="text-xl font-bold text-gray-900">{blok.name}</h2>
          {weekday && (
            <span className="text-sm text-gray-500 capitalize">
              {weekday}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {/* Time */}
          {time && (
            <div className="flex items-center gap-2 text-gray-700 text-sm">
              <Clock className="h-4 w-4 text-primary shrink-0" />
              <span>{time}</span>
            </div>
          )}

          {/* Location */}
          {blok.location && (
            <div className="flex items-center gap-2 text-gray-700 text-sm">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              <span>{blok.location}</span>
            </div>
          )}
        </div>

        {(blok.openingTime || blok.locationAddress) && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            {/* Opening Time */}
            {blok.openingTime && (
              <RichText
                content={blok.openingTime}
                className="prose prose-sm text-gray-600"
              />
            )}

            {/* Location Address */}
            {blok.locationAddress && (
              <div className="mt-2">
                <RichText
                  content={blok.locationAddress}
                  className="prose prose-sm text-gray-600"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AgendaTeaser;
