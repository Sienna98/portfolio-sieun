"use client";

import {
  ExperienceItem,
  ExperienceList,
  ExperienceStat,
} from "@/data/experience-data";
import { ExperienceListEn } from "@/data/en/experience-data";
import { commonMotion, staggerMotion } from "@/motions/common-motions";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import PageNav from "@/components/page-nav";
import { useState } from "react";

/**
 * 큰 숫자 + 작은 라벨.
 * panel: 프로젝트별 지표 (연한 초록 패널)
 * plain: 회사 전체 개요 (배경·테두리 없이 숫자만 크게, 아래 구분선은 섹션 divide가 담당)
 */
const StatGrid = ({
  stats,
  size = "md",
  variant = "panel",
}: {
  stats: ExperienceStat[];
  size?: "md" | "lg";
  variant?: "panel" | "plain";
}) => (
  <div
    className={
      variant === "plain"
        ? "py-2 md:py-3"
        : "rounded-xl bg-[#f3faf6] px-4 py-4 md:px-6 md:py-5"
    }
  >
    <ul
      className={`grid gap-x-4 gap-y-5 ${
        stats.length >= 4
          ? "grid-cols-2 md:grid-cols-4"
          : stats.length === 3
            ? "grid-cols-3"
            : "grid-cols-2"
      }`}
    >
      {stats.map((stat, idx) => (
        <li
          key={idx}
          className={`min-w-0 ${
            idx !== 0
              ? variant === "plain"
                ? "md:border-l md:border-gray-200 md:pl-5"
                : "md:border-l md:border-[#d6eee0] md:pl-4"
              : ""
          }`}
        >
          <div
            className={`font-bold tracking-tight break-keep leading-tight ${
              variant === "plain"
                ? "text-3xl md:text-[36px] text-[#2f9a62]"
                : size === "lg"
                  ? "text-2xl md:text-[28px]"
                  : "text-xl md:text-2xl"
            }`}
          >
            {stat.value}
          </div>
          <div
            className={`mt-1 break-keep leading-4 whitespace-pre-line ${
              variant === "plain"
                ? "text-[13px] text-[#444] font-medium"
                : "text-xs text-[#555]"
            }`}
          >
            {stat.label}
          </div>
          {stat.note && (
            <div className="text-[11px] text-[#9a9a9a] mt-0.5 break-keep leading-4">
              {stat.note}
            </div>
          )}
        </li>
      ))}
    </ul>
  </div>
);

/** "라벨 : 설명" 형태면 라벨을 왼쪽 열로 분리 */
const splitHighlight = (text: string) => {
  const idx = text.indexOf(" : ");
  if (idx === -1) return { label: null, body: text };
  return { label: text.slice(0, idx), body: text.slice(idx + 3) };
};

const HighlightRows = ({ items }: { items: string[] }) => (
  <ul className="flex flex-col">
    {items.map((text, idx) => {
      const { label, body } = splitHighlight(text);
      return (
        <li
          key={idx}
          className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-x-4 gap-y-0.5 py-2.5 border-b border-gray-100 last:border-b-0 text-sm leading-6 break-keep"
        >
          {label ? (
            <>
              <div className="font-semibold text-[#2f9a62] md:text-[#222] md:pr-2">
                {label}
              </div>
              <div className="text-[#444]">{body}</div>
            </>
          ) : (
            <div className="md:col-span-2 text-[#444]">{body}</div>
          )}
        </li>
      );
    })}
  </ul>
);

const Tag = ({ label }: { label: string }) => (
  <span className="inline-block mr-2 shrink-0 text-[11px] font-semibold text-[#2f9a62] bg-[#e4f7ec] rounded px-1.5 py-[1px] align-middle">
    {label}
  </span>
);

const ExperienceCard = ({
  item,
  itemKey,
}: {
  item: ExperienceItem;
  itemKey: string;
}) => {
  const { t, withLang } = useLang();
  const [open, setOpen] = useState(false);
  const issueCount = item.issues?.length ?? 0;

  return (
    <motion.div
      className="flex flex-col gap-4 py-12 first:pt-0 last:pb-0"
      variants={staggerMotion}
      initial="start"
      whileInView="end"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div variants={commonMotion}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-bold text-lg break-keep">{item.title}</h3>
          <span className="text-[#969696] text-sm">{item.date}</span>
        </div>
        {item.role && (
          <div className="text-sm text-[#2f9a62] font-medium mt-0.5 break-keep">
            {item.role}
          </div>
        )}
        {item.summary && (
          <p className="text-sm text-[#555] mt-2 break-keep leading-6">
            {item.summary}
          </p>
        )}
      </motion.div>

      {item.stats && (
        <motion.div variants={commonMotion}>
          <StatGrid stats={item.stats} />
        </motion.div>
      )}

      {item.badges && (
        <motion.ul className="flex flex-wrap gap-1.5" variants={commonMotion}>
          {item.badges.map((badge, idx) => (
            <li
              key={idx}
              className="text-xs font-medium rounded-full bg-[#e4f7ec] text-[#2f9a62] px-2.5 py-1 break-keep"
            >
              {badge}
            </li>
          ))}
        </motion.ul>
      )}

      {item.highlights && (
        <motion.div variants={commonMotion}>
          <HighlightRows items={item.highlights} />
        </motion.div>
      )}

      {(item.links || issueCount > 0) && (
        <motion.div
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm"
          variants={commonMotion}
        >
          {issueCount > 0 && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={`${itemKey}-issues`}
              className="flex items-center gap-1 font-semibold"
            >
              {t(`이슈 해결 ${issueCount}건`, `Issues solved (${issueCount})`)}
              <img
                src="/icons/arrow-down.svg"
                alt=""
                width={18}
                height={18}
                className={`transition-transform ${open ? "rotate-180" : ""}`}
              />
            </button>
          )}
          {item.links?.map((link, idx) =>
            link.external ? (
              <a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#969696] border-b border-gray-400 break-keep"
              >
                {link.label} ↗
              </a>
            ) : (
              <Link
                key={idx}
                href={withLang(link.href)}
                className="text-[#969696] border-b border-gray-400 break-keep"
              >
                {link.label}
              </Link>
            ),
          )}
        </motion.div>
      )}

      {issueCount > 0 && (
        <div
          id={`${itemKey}-issues`}
          inert={!open}
          className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <ul className="overflow-hidden flex flex-col gap-2">
            {item.issues!.map((issue, idx) => (
              <li
                key={idx}
                className="rounded-xl bg-[#f7f7f7] px-4 py-3 text-sm leading-6 break-keep"
              >
                <div className="font-semibold mb-1">{issue.title}</div>
                <div className="text-[#444]">
                  <Tag label={t("문제", "Problem")} />
                  {issue.problem}
                </div>
                <div className="mt-1 text-[#444]">
                  <Tag label={t("해결", "Solution")} />
                  {issue.solution}
                  {issue.link && (
                    <>
                      {" "}
                      <a
                        href={issue.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#969696] border-b border-gray-400 text-xs"
                      >
                        {issue.link.label} ↗
                      </a>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {item.images?.map((img, idx) => (
        <motion.div key={idx} variants={commonMotion} className="pt-1">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            className="rounded-xl border border-gray-100 w-full max-w-[640px] h-auto"
          />
        </motion.div>
      ))}

      {item.skills && (
        <motion.ul className="flex flex-wrap gap-1.5" variants={commonMotion}>
          {item.skills.map((skill, idx) => (
            <li
              className="inline-block bg-[#58CE8F] text-white rounded-md px-2 py-0.5 text-xs"
              key={idx}
            >
              {skill}
            </li>
          ))}
        </motion.ul>
      )}
    </motion.div>
  );
};

const ExperiencePage = () => {
  const { t } = useLang();
  const experienceList = t(ExperienceList, ExperienceListEn);

  return (
    <article className="px-5 pb-5 mb-[60px] md:mb-8 md:px-8 md:pb-8 min-w-[375px]">
      {experienceList.map((company, companyIdx) => (
        <div
          className={`block py-12 md:flex gap-3 ${
            companyIdx !== experienceList.length - 1 ? "border-b" : ""
          }`}
          key={companyIdx}
        >
          <motion.div
            className="mb-8 w-full md:mb-0 md:w-1/5 min-w-[150px] flex flex-col gap-1 md:sticky md:top-8 md:self-start"
            variants={commonMotion}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
          >
            <div className="font-bold text-2xl md:text-xl">{company.title}</div>
            <div className="text-[#969696] text-md">{company.date}</div>
            <div className="text-sm">{company.team}</div>
          </motion.div>
          <div className="w-full flex flex-col divide-y divide-gray-100 md:w-4/5">
            {company.overview && (
              <motion.div
                className="pb-12"
                variants={commonMotion}
                initial="start"
                whileInView="end"
                viewport={{ once: true }}
              >
                <StatGrid stats={company.overview} size="lg" variant="plain" />
              </motion.div>
            )}
            {company.contents.map((item, idx) => (
              <ExperienceCard
                key={idx}
                item={item}
                itemKey={`${companyIdx}-${idx}`}
              />
            ))}
          </div>
        </div>
      ))}
      <PageNav className="md:pb-4" />
    </article>
  );
};

export default ExperiencePage;
